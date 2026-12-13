import { getRepositoryToken } from '@nestjs/typeorm';
import { createTestApp, TestApp, registerUser, createCar, uniqueEmail } from './app.helper';
import { EmailService } from '../src/common/email/email.service';
import { User, UserRole } from '../src/users/user.entity';
import { SearchAlert, AlertFrequency } from '../src/users/search-alert.entity';

describe('Express Sell visibility', () => {
  let t: TestApp;
  const sent: string[] = [];
  const emailMock = new Proxy(
    {
      sendSearchAlertEmail: async (to: string) => {
        sent.push(to);
      },
    } as Record<string | symbol, unknown>,
    // Every other email is a no-op. `then` must stay undefined or Nest awaits the mock.
    { get: (target, key) => (key in target || key === 'then' ? target[key] : async () => true) },
  );

  beforeAll(async () => {
    t = await createTestApp((b) => b.overrideProvider(EmailService).useValue(emailMock));
  });
  afterAll(async () => {
    await t.close();
  });

  const LIST = `query { getExpressSaleOpportunities { id } }`;
  const SET_STATUS = `mutation S($userId: String!, $status: DealerStatus!) {
    updateDealerStatus(userId: $userId, status: $status) { id dealerStatus }
  }`;

  async function registerAdmin() {
    const admin = await registerUser(t);
    await t.app.get(getRepositoryToken(User)).update(admin.userId, { role: UserRole.ADMIN });
    return admin;
  }

  it('shows the list only to approved dealers and admins', async () => {
    const admin = await registerAdmin();
    const seller = await registerUser(t);
    const dealer = await registerUser(t, { dealerName: 'Dealer Co' });
    const car = await createCar(t, seller.token, { quickSale: true });

    const pending = await t.gql(LIST, { token: dealer.token });
    expect(pending.body.errors).toBeDefined();

    const approve = await t.gql(SET_STATUS, {
      token: admin.token,
      variables: { userId: dealer.userId, status: 'APPROVED' },
    });
    expect(approve.body.data.updateDealerStatus.dealerStatus).toBe('APPROVED');

    for (const token of [dealer.token, admin.token]) {
      const res = await t.gql(LIST, { token });
      expect(res.body.errors).toBeUndefined();
      expect(res.body.data.getExpressSaleOpportunities.map((c: { id: string }) => c.id)).toContain(car.id);
    }

    await t.gql(SET_STATUS, { token: admin.token, variables: { userId: dealer.userId, status: 'SUSPENDED' } });
    const suspended = await t.gql(LIST, { token: dealer.token });
    expect(suspended.body.errors).toBeDefined();
  });

  it('does not let a dealer approve themselves', async () => {
    const dealer = await registerUser(t, { dealerName: 'Self Approver' });
    const res = await t.gql(SET_STATUS, {
      token: dealer.token,
      variables: { userId: dealer.userId, status: 'APPROVED' },
    });
    expect(res.body.errors).toBeDefined();
    expect((await t.gql(LIST, { token: dealer.token })).body.errors).toBeDefined();
  });

  it('sends no search-alert email for a quick-sale listing', async () => {
    const buyer = await registerUser(t, { email: uniqueEmail('alert') });
    const seller = await registerUser(t);
    // Written directly: createSearchAlert currently rejects its own input.
    await t.app
      .get(getRepositoryToken(SearchAlert))
      .save({ userId: buyer.userId, name: 'Any car', frequency: AlertFrequency.INSTANT });
    const mine = () => sent.filter((to) => to === buyer.email).length;
    const settle = () => new Promise((resolve) => setTimeout(resolve, 1000));

    await createCar(t, seller.token, { quickSale: true });
    await settle();
    expect(mine()).toBe(0);

    // Control: an ordinary listing does notify, so the check above means something.
    await createCar(t, seller.token);
    await settle();
    expect(mine()).toBe(1);
  });
});
