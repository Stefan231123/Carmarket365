import { getRepositoryToken } from '@nestjs/typeorm';
import { createTestApp, TestApp, registerUser, createCar, VALID_PASSWORD } from './app.helper';
import { EmailService } from '../src/common/email/email.service';
import { User, UserRole } from '../src/users/user.entity';

describe('Private user and listing data', () => {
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

  const CAR = `query C($id: String!) {
    getCarById(id: $id) {
      id contactEmail contactPhone
      seller { id name email phone }
    }
  }`;

  it('hides the seller account email and other private fields from anonymous visitors', async () => {
    const seller = await registerUser(t);
    const car = await createCar(t, seller.token, { contactEmail: 'seller-contact@test.example', contactPhone: '070111222' });

    const res = await t.gql(CAR, { variables: { id: car.id } });
    expect(res.body.errors).toBeUndefined();
    const c = res.body.data.getCarById;
    expect(c.contactEmail).toBeNull();
    expect(c.contactPhone).toBe('070111222');
    expect(c.seller.email).toBeNull();
    expect(c.seller.phone).toBeNull();
    expect(c.seller.name ?? '').not.toContain('@');

    const list = await t.gql(`query { getCars { id contactEmail seller { email } } }`);
    expect(list.body.errors).toBeUndefined();
    for (const row of list.body.data.getCars) {
      expect(row.contactEmail).toBeNull();
      expect(row.seller.email).toBeNull();
    }
  });

  it('hides them from other signed-in users too', async () => {
    const seller = await registerUser(t);
    const other = await registerUser(t);
    const car = await createCar(t, seller.token, { contactEmail: 'seller-contact@test.example' });

    const res = await t.gql(CAR, { token: other.token, variables: { id: car.id } });
    expect(res.body.data.getCarById.contactEmail).toBeNull();
    expect(res.body.data.getCarById.seller.email).toBeNull();
  });

  it('exports only data that belongs to the person asking', async () => {
    const seller = await registerUser(t);
    const buyer = await registerUser(t);
    const car = await createCar(t, seller.token, { contactEmail: 'export-seller@test.example' });
    const own = await createCar(t, buyer.token, { contactEmail: 'export-own@test.example' });
    await t.gql(`mutation S($id: String!) { saveCar(carId: $id) { id } }`, { token: buyer.token, variables: { id: car.id } });

    const res = await t.gql(`query { exportMyData }`, { token: buyer.token });
    expect(res.body.errors).toBeUndefined();
    const data = res.body.data.exportMyData;
    expect(data.profile.email).toBe(buyer.email);
    expect(data.listings).toEqual([expect.objectContaining({ id: own.id, contactEmail: 'export-own@test.example' })]);
    expect(data.savedCars).toEqual([expect.objectContaining({ carId: car.id })]);

    const text = JSON.stringify(data);
    expect(text).not.toContain(seller.email);
    expect(text).not.toContain('export-seller@test.example');
    expect(text).not.toMatch(/password|\$2[aby]\$/i);
  });

  it('shows the owner their own data, including right after signing in', async () => {
    const seller = await registerUser(t);
    const car = await createCar(t, seller.token, { contactEmail: 'mine@test.example' });

    const own = await t.gql(CAR, { token: seller.token, variables: { id: car.id } });
    expect(own.body.data.getCarById.contactEmail).toBe('mine@test.example');
    expect(own.body.data.getCarById.seller.email).toBe(seller.email);

    const me = await t.gql(`query { getCurrentUser { email marketingEmailsEnabled } }`, { token: seller.token });
    expect(me.body.data.getCurrentUser.email).toBe(seller.email);
    expect(me.body.data.getCurrentUser.marketingEmailsEnabled).not.toBeNull();

    const login = await t.gql(
      `mutation L($input: LoginInput!) { login(input: $input) { access_token user { email } } }`,
      { variables: { input: { email: seller.email, password: VALID_PASSWORD } } },
    );
    expect(login.body.errors).toBeUndefined();
    expect(login.body.data.login.user.email).toBe(seller.email);
  });

  it('shows admins everything', async () => {
    const seller = await registerUser(t);
    const admin = await registerUser(t);
    await t.app.get(getRepositoryToken(User)).update(admin.userId, { role: UserRole.ADMIN });
    const car = await createCar(t, seller.token, { contactEmail: 'seller-contact@test.example' });

    const res = await t.gql(CAR, { token: admin.token, variables: { id: car.id } });
    expect(res.body.data.getCarById.contactEmail).toBe('seller-contact@test.example');
    expect(res.body.data.getCarById.seller.email).toBe(seller.email);
  });

  it('lets approved dealers reach Express Sale sellers, but not their account email', async () => {
    const admin = await registerUser(t);
    await t.app.get(getRepositoryToken(User)).update(admin.userId, { role: UserRole.ADMIN });
    const seller = await registerUser(t);
    const dealer = await registerUser(t, { dealerName: 'Dealer Co' });
    await t.gql(
      `mutation S($userId: String!, $status: DealerStatus!) { updateDealerStatus(userId: $userId, status: $status) { id } }`,
      { token: admin.token, variables: { userId: dealer.userId, status: 'APPROVED' } },
    );
    const express = await createCar(t, seller.token, { quickSale: true, contactEmail: 'express@test.example' });
    const normal = await createCar(t, seller.token, { contactEmail: 'normal@test.example' });

    const opp = await t.gql(`query { getExpressSaleOpportunities { id contactEmail seller { email } } }`, { token: dealer.token });
    expect(opp.body.errors).toBeUndefined();
    const row = opp.body.data.getExpressSaleOpportunities.find((c: { id: string }) => c.id === express.id);
    expect(row.contactEmail).toBe('express@test.example');
    expect(row.seller.email).toBeNull();

    const regular = await t.gql(CAR, { token: dealer.token, variables: { id: normal.id } });
    expect(regular.body.data.getCarById.contactEmail).toBeNull();
  });
});
