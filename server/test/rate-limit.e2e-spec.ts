import { createTestApp, TestApp } from './app.helper';

/**
 * Rate limiting is off under NODE_ENV=test (ThrottlerModule.skipIf), so this
 * suite switches NODE_ENV once the app has booted. It also poses as Railway, so
 * each test can be its own visitor by sending a different X-Real-IP.
 */
describe('Rate limiting', () => {
  let t: TestApp;
  const env = { NODE_ENV: process.env.NODE_ENV, RAILWAY_ENVIRONMENT_ID: process.env.RAILWAY_ENVIRONMENT_ID };

  beforeAll(async () => {
    t = await createTestApp();
    process.env.NODE_ENV = 'rate-limit-test';
  });
  beforeEach(() => {
    process.env.RAILWAY_ENVIRONMENT_ID = 'test';
  });
  afterAll(async () => {
    for (const [key, value] of Object.entries(env)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    await t.close();
  });

  /** Send `query` `times` times as one visitor; return how many were throttled. */
  async function hit(query: string, ip: string, times: number): Promise<number> {
    let throttled = 0;
    for (let i = 0; i < times; i++) {
      const res = await t.http().post('/graphql').set('X-Real-IP', ip).send({ query });
      if (res.body.errors?.some((e: { message: string }) => e.message.includes('ThrottlerException'))) {
        throttled += 1;
      }
    }
    return throttled;
  }

  const BROWSE = `query { getAllCarMakes }`;
  const LISTINGS = `query { getCars { id } }`;
  const LOGIN = `mutation { login(input: { email: "nobody@test.example", password: "Wrong1234" }) { access_token } }`;

  it('allows 120 browsing queries a minute per visitor', async () => {
    expect(await hit(BROWSE, '203.0.113.1', 120)).toBe(0);
    expect(await hit(BROWSE, '203.0.113.1', 1)).toBe(1);
  });

  it('allows 60 bulk listing queries a minute without affecting other queries', async () => {
    expect(await hit(LISTINGS, '203.0.113.2', 60)).toBe(0);
    expect(await hit(LISTINGS, '203.0.113.2', 1)).toBe(1);
    expect(await hit(BROWSE, '203.0.113.2', 1)).toBe(0);
  });

  it.each([
    ['login', LOGIN, 5],
    [
      'register',
      `mutation { register(input: { email: "not-an-email", password: "x", name: "x" }) { access_token } }`,
      3,
    ],
    ['socialLogin', `mutation { socialLogin(provider: "none", token: "x", email: "a@test.example") { access_token } }`, 5],
    ['requestPasswordReset', `mutation { requestPasswordReset(email: "nobody@test.example") }`, 3],
    ['resetPassword', `mutation { resetPassword(token: "x", email: "nobody@test.example", newPassword: "Test1234") }`, 3],
    ['resendVerificationEmail', `mutation { resendVerificationEmail(email: "nobody@test.example") }`, 3],
    ['subscribeToMobileApp', `mutation { subscribeToMobileApp(email: "nobody@test.example") }`, 5],
    ['changePassword', `mutation { changePassword(currentPassword: "x", newPassword: "Test1234") }`, 5],
    [
      'sendContactMessage',
      `mutation { sendContactMessage(name: "x", email: "nobody@test.example", subject: "x", inquiryType: "x", message: "x") }`,
      5,
    ],
  ])('limits %s', async (_name, query, limit) => {
    expect(await hit(query, '203.0.113.3', limit)).toBe(0);
    expect(await hit(query, '203.0.113.3', 1)).toBe(1);
  });

  // An admin works through a queue of dealers, so these must not pick up the
  // sign-in limit. The throttler runs before auth, so no admin token is needed.
  it.each([
    ['getUsers', `query { getUsers { id } }`],
    ['updateDealerStatus', `mutation { updateDealerStatus(userId: "x", status: APPROVED) { id } }`],
  ])('allows more than 5 %s calls a minute', async (_name, query) => {
    expect(await hit(query, '203.0.113.6', 30)).toBe(0);
  });

  it('counts each visitor separately', async () => {
    expect(await hit(LOGIN, '203.0.113.4', 6)).toBe(1);
    expect(await hit(LOGIN, '203.0.113.5', 5)).toBe(0);
  });

  it('trusts X-Real-IP only on Railway', async () => {
    delete process.env.RAILWAY_ENVIRONMENT_ID;
    let throttled = 0;
    for (let i = 0; i < 6; i++) {
      throttled += await hit(LOGIN, `198.51.100.${i}`, 1);
    }
    expect(throttled).toBe(1);
  });
});
