import { getRepositoryToken } from '@nestjs/typeorm';
import { createTestApp, TestApp, registerUser } from './app.helper';
import { User, UserRole } from '../src/users/user.entity';

describe('Dealer approval (admin only)', () => {
  let t: TestApp;

  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(async () => {
    await t.close();
  });

  // The fields the admin dashboard reads.
  const LIST = `query {
    getUsers {
      id role email name phone createdAt
      dealerName dealerPhoneNumber dealerCity dealerStatus
    }
  }`;
  const SET_STATUS = `mutation S($userId: String!, $status: DealerStatus!) {
    updateDealerStatus(userId: $userId, status: $status) { id dealerStatus }
  }`;

  async function registerAdmin() {
    const admin = await registerUser(t);
    await t.app.get(getRepositoryToken(User)).update(admin.userId, { role: UserRole.ADMIN });
    return admin;
  }

  const stored = (id: string): Promise<User> => t.app.get(getRepositoryToken(User)).findOneBy({ id });

  it('refuses anyone who is not an admin, and changes nothing', async () => {
    const buyer = await registerUser(t);
    const dealer = await registerUser(t, { dealerName: 'Target Dealer' });
    const otherDealer = await registerUser(t, { dealerName: 'Other Dealer' });

    const callers = { anonymous: undefined, buyer: buyer.token, self: dealer.token, otherDealer: otherDealer.token };
    for (const [who, token] of Object.entries(callers)) {
      const list = await t.gql(LIST, { token });
      expect({ who, data: list.body.data }).toEqual({ who, data: null });

      for (const status of ['APPROVED', 'REJECTED', 'SUSPENDED']) {
        const res = await t.gql(SET_STATUS, { token, variables: { userId: dealer.userId, status } });
        expect({ who, status, refused: !!res.body.errors }).toEqual({ who, status, refused: true });
      }
    }

    const after = await stored(dealer.userId);
    expect(after.dealerStatus).toBe('PENDING');
    expect(after.dealerApprovedAt).toBeNull();
  });

  it('lets an admin list dealers and approve, suspend or reject them', async () => {
    const admin = await registerAdmin();
    const dealer = await registerUser(t, { dealerName: 'Listed Dealer' });

    const list = await t.gql(LIST, { token: admin.token });
    expect(list.body.errors).toBeUndefined();
    const row = list.body.data.getUsers.find((u: { id: string }) => u.id === dealer.userId);
    expect(row).toMatchObject({
      role: 'DEALER',
      email: dealer.email,
      dealerName: 'Listed Dealer',
      dealerStatus: 'PENDING',
    });

    for (const status of ['APPROVED', 'SUSPENDED', 'REJECTED']) {
      const res = await t.gql(SET_STATUS, { token: admin.token, variables: { userId: dealer.userId, status } });
      expect(res.body.errors).toBeUndefined();
      const after = await stored(dealer.userId);
      expect(after.dealerStatus).toBe(status);
      // The approval date exists only while the dealer is approved.
      expect(!!after.dealerApprovedAt).toBe(status === 'APPROVED');
    }
  });

  it('refuses to set a dealer status on an account that is not a dealer', async () => {
    const admin = await registerAdmin();
    const buyer = await registerUser(t);

    const res = await t.gql(SET_STATUS, { token: admin.token, variables: { userId: buyer.userId, status: 'APPROVED' } });
    expect(res.body.errors).toBeDefined();
    expect((await stored(buyer.userId)).dealerStatus).toBeNull();
  });
});
