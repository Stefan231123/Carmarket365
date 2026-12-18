import { getRepositoryToken } from '@nestjs/typeorm';
import { createTestApp, TestApp, registerUser, VALID_PASSWORD } from './app.helper';
import { EmailService } from '../src/common/email/email.service';
import { User, UserRole } from '../src/users/user.entity';

describe('Security hardening', () => {
  let t: TestApp;
  const noEmail = new Proxy({} as Record<string | symbol, unknown>, {
    get: (_target, key) => (key === 'then' ? undefined : async () => true),
  });

  beforeAll(async () => {
    t = await createTestApp((b) => b.overrideProvider(EmailService).useValue(noEmail));
  });
  afterAll(async () => {
    await t.close();
  });

  const LOGIN = `mutation L($input: LoginInput!) { login(input: $input) { access_token } }`;
  const ME = `query { getCurrentUser { id } }`;

  it('cuts off a suspended account: existing token and new logins', async () => {
    const admin = await registerUser(t);
    await t.app.get(getRepositoryToken(User)).update(admin.userId, { role: UserRole.ADMIN });
    const user = await registerUser(t);

    expect((await t.gql(ME, { token: user.token })).body.data.getCurrentUser.id).toBe(user.userId);

    const suspend = await t.gql(
      `mutation S($userId: String!) { updateUserStatus(userId: $userId, status: "suspended") { id } }`,
      { token: admin.token, variables: { userId: user.userId } },
    );
    expect(suspend.body.errors).toBeUndefined();

    const me = await t.gql(ME, { token: user.token });
    expect(me.body.errors).toBeDefined();

    const login = await t.gql(LOGIN, { variables: { input: { email: user.email, password: VALID_PASSWORD } } });
    expect(login.body.errors?.[0]?.message).toMatch(/suspended/i);
  });

  it('locks an account after 10 failed passwords, even with the right one next', async () => {
    const user = await registerUser(t);
    for (let i = 0; i < 10; i++) {
      const bad = await t.gql(LOGIN, { variables: { input: { email: user.email, password: 'WrongPass1' } } });
      expect(bad.body.errors?.[0]?.message).toMatch(/invalid credentials/i);
    }
    const locked = await t.gql(LOGIN, { variables: { input: { email: user.email, password: VALID_PASSWORD } } });
    expect(locked.body.errors?.[0]?.message).toMatch(/too many failed attempts/i);
  });

  it('a successful login resets the failure count', async () => {
    const user = await registerUser(t);
    for (let i = 0; i < 9; i++) {
      await t.gql(LOGIN, { variables: { input: { email: user.email, password: 'WrongPass1' } } });
    }
    const ok = await t.gql(LOGIN, { variables: { input: { email: user.email, password: VALID_PASSWORD } } });
    expect(ok.body.data.login.access_token).toBeTruthy();
    const again = await t.gql(LOGIN, { variables: { input: { email: user.email, password: 'WrongPass1' } } });
    expect(again.body.errors?.[0]?.message).toMatch(/invalid credentials/i);
  });

  it('blocks cross-site POSTs to the REST API but allows the site and native app', async () => {
    const user = await registerUser(t);
    const body = { fileName: 'a.jpg', contentType: 'image/jpeg' };

    const evil = await t.http().post('/api/uploads/presign').set('Origin', 'https://evil.example')
      .set('Authorization', `Bearer ${user.token}`).send(body);
    expect(evil.status).toBe(403);

    const site = await t.http().post('/api/uploads/presign').set('Origin', 'https://www.carmarket365.com')
      .set('Authorization', `Bearer ${user.token}`).send(body);
    expect(site.status).not.toBe(403);

    const app = await t.http().post('/api/uploads/presign')
      .set('Authorization', `Bearer ${user.token}`).send(body);
    expect(app.status).not.toBe(403);
  });
});
