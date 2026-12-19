import { createHash } from 'crypto';
import { DataSource } from 'typeorm';
import { createTestApp, TestApp, registerUser } from './app.helper';
import { User } from '../src/users/user.entity';
import { S3Service } from '../src/common/s3/s3.service';

/**
 * Password-reset / activation tokens and profile-photo URLs.
 */
describe('Account tokens and profile photo', () => {
  let t: TestApp;
  let users: ReturnType<DataSource['getRepository']>;
  beforeAll(async () => {
    t = await createTestApp();
    users = t.app.get(DataSource).getRepository(User);
  });
  afterAll(async () => {
    await t.close();
  });

  const RESET = `mutation R($token: String!, $email: String!, $pw: String!) {
    resetPassword(token: $token, email: $email, newPassword: $pw)
  }`;
  const sha = (s: string) => createHash('sha256').update(s).digest('hex');
  const giveToken = (id: string, raw: string, extra: Partial<User> = {}) =>
    users.update(id, { passwordResetToken: sha(raw), passwordResetExpires: new Date(Date.now() + 3600_000), ...extra } as any);

  it('a reset link works only once', async () => {
    const u = await registerUser(t);
    await giveToken(u.userId, 'once-token');
    const first = await t.gql(RESET, { variables: { token: 'once-token', email: u.email, pw: 'NewPass123' } });
    expect(first.body.errors).toBeUndefined();
    expect(first.body.data.resetPassword).toBe(true);
    const again = await t.gql(RESET, { variables: { token: 'once-token', email: u.email, pw: 'Another123' } });
    expect(again.body.errors).toBeDefined();
  });

  it('setting a password activates an account created by bulk import', async () => {
    const u = await registerUser(t);
    await giveToken(u.userId, 'activate-token', { isActive: false, isEmailVerified: false, lastLoginAt: null as any });
    const res = await t.gql(RESET, { variables: { token: 'activate-token', email: u.email, pw: 'NewPass123' } });
    expect(res.body.errors).toBeUndefined();
    const after = (await users.findOne({ where: { id: u.userId } })) as User;
    expect(after.isActive).toBe(true);
    expect(after.isEmailVerified).toBe(true);
  });

  it('a suspended account stays suspended after a password reset', async () => {
    const u = await registerUser(t);
    await giveToken(u.userId, 'suspended-token', { isActive: false, lastLoginAt: new Date() });
    await t.gql(RESET, { variables: { token: 'suspended-token', email: u.email, pw: 'NewPass123' } });
    const after = (await users.findOne({ where: { id: u.userId } })) as User;
    expect(after.isActive).toBe(false);
  });

  const PROFILE = `mutation P($avatarUrl: String) { updateMyProfile(avatarUrl: $avatarUrl) { id avatarUrl } }`;

  it('rejects a profile photo URL that is not our own upload', async () => {
    const u = await registerUser(t);
    const res = await t.gql(PROFILE, { token: u.token, variables: { avatarUrl: 'https://evil.example/tracker.png' } });
    expect(res.body.errors).toBeDefined();
  });

  it("accepts the user's own upload and clearing the photo", async () => {
    const u = await registerUser(t);
    const own = t.app.get(S3Service).publicUrlFor(`avatars/${u.userId}/abc123.jpg`);
    const ok = await t.gql(PROFILE, { token: u.token, variables: { avatarUrl: own } });
    expect(ok.body.errors).toBeUndefined();
    expect(ok.body.data.updateMyProfile.avatarUrl).toBe(own);

    const other = await registerUser(t);
    const stolen = await t.gql(PROFILE, { token: other.token, variables: { avatarUrl: own } });
    expect(stolen.body.errors).toBeDefined();

    const cleared = await t.gql(PROFILE, { token: u.token, variables: { avatarUrl: '' } });
    expect(cleared.body.errors).toBeUndefined();
  });
});
