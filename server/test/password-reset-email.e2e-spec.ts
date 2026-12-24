import { createTestApp, TestApp, registerUser } from './app.helper';
import { EmailService, EmailTemplate } from '../src/common/email/email.service';

describe('Password reset email', () => {
  let t: TestApp;
  let sent: jest.SpyInstance<Promise<boolean>, [EmailTemplate]>;

  beforeAll(async () => {
    t = await createTestApp();
    sent = jest.spyOn(t.app.get(EmailService), 'sendEmail').mockResolvedValue(true);
  });
  afterAll(async () => {
    await t.close();
  });

  it.each([
    [null, 'mk', /^Ресетирање на лозинката/],
    ['sq', 'sq', /^Rivendosja e fjalëkalimit/],
    ['en', 'en', /^Reset Your/],
  ])('with language %s is written in %s, with a working link', async (stored, lang, subject) => {
    const user = await registerUser(t);
    if (stored) {
      const set = await t.gql(
        `mutation L($code: String!) { updateLanguagePreference(languageCode: $code) { id } }`,
        { token: user.token, variables: { code: stored } },
      );
      expect(set.body.errors).toBeUndefined();
    }

    sent.mockClear();
    const res = await t.gql(`mutation R($email: String!) { requestPasswordReset(email: $email) }`, {
      variables: { email: user.email },
    });
    expect(res.body.data).toEqual({ requestPasswordReset: true });

    const mail = sent.mock.calls.map(([m]) => m).find((m) => m.to === user.email)!;
    expect(mail.subject).toMatch(subject);
    expect(mail.html).toContain(`lang="${lang}"`);

    const token = /token=([0-9a-f]{64})/.exec(mail.html)![1];
    const reset = await t.gql(
      `mutation P($token: String!, $email: String!, $newPassword: String!) {
         resetPassword(token: $token, email: $email, newPassword: $newPassword)
       }`,
      { variables: { token, email: user.email, newPassword: 'Changed1234' } },
    );
    expect(reset.body.errors).toBeUndefined();
    expect(reset.body.data.resetPassword).toBe(true);
  });
});
