import { getRepositoryToken } from '@nestjs/typeorm';
import { createTestApp, TestApp, registerUser, createCar } from './app.helper';
import { EmailService } from '../src/common/email/email.service';
import { User, UserRole } from '../src/users/user.entity';

// Logo URLs are checked against the storage address; CI has no storage configured
process.env.S3_PUBLIC_BASE_URL = 'https://images.test.example';

describe('Dealer reports and profile', () => {
  let t: TestApp;
  const replies: { to: string; response: string }[] = [];
  const emailMock = new Proxy(
    {
      sendInquiryReplyEmail: async (to: string, _name: string, _car: string, response: string) => {
        replies.push({ to, response });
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

  const VIEW = `mutation V($input: RecordCarViewInput!) { recordCarView(input: $input) { id } }`;
  const MINE = `query { getMyListings { id viewCount inquiryCount updatedAt } }`;
  const INQUIRE = `mutation I($input: CreateCarInquiryInput!) { createCarInquiry(input: $input) { id } }`;
  const REPLY = `mutation R($id: String!, $input: UpdateCarInquiryInput!) {
    updateCarInquiry(id: $id, input: $input) { id status sellerResponse repliedAt createdAt }
  }`;

  async function listing(token: string, carId: string) {
    const res = await t.gql(MINE, { token });
    return res.body.data.getMyListings.find((c: { id: string }) => c.id === carId);
  }

  async function view(carId: string, opts: { token?: string; ip?: string } = {}) {
    const req = t.http().post('/graphql').send({ query: VIEW, variables: { input: { carId } } });
    if (opts.token) req.set('Authorization', `Bearer ${opts.token}`);
    if (opts.ip) req.set('X-Forwarded-For', opts.ip);
    const res = await req;
    expect(res.body.errors).toBeUndefined();
    return res;
  }

  async function inquire(carId: string, email = 'buyer@test.example') {
    const res = await t.gql(INQUIRE, {
      variables: {
        input: { carId, inquirerName: 'Buyer', inquirerEmail: email, inquiryType: 'GENERAL', message: 'Still for sale?' },
      },
    });
    expect(res.body.errors).toBeUndefined();
    return res.body.data.createCarInquiry.id as string;
  }

  it('counts each visitor once, never the owner, without changing updatedAt', async () => {
    const seller = await registerUser(t, { dealerName: 'Views Co' });
    const buyer = await registerUser(t);
    const car = await createCar(t, seller.token);
    const before = await listing(seller.token, car.id);

    await view(car.id, { token: seller.token });
    await view(car.id, { token: buyer.token });
    await view(car.id, { token: buyer.token });

    const after = await listing(seller.token, car.id);
    expect(after.viewCount).toBe(1);
    expect(after.updatedAt).toBe(before.updatedAt);
  });

  it('counts an anonymous visitor once a day per address', async () => {
    const seller = await registerUser(t);
    const car = await createCar(t, seller.token);

    await view(car.id);
    await view(car.id);

    expect((await listing(seller.token, car.id)).viewCount).toBe(1);
  });

  it('does not let a listing owner read who viewed it', async () => {
    const seller = await registerUser(t);
    const car = await createCar(t, seller.token);
    await view(car.id);
    const res = await t.gql(`query G($carId: String!) { getCarViews(carId: $carId) { id ipAddress } }`, {
      token: seller.token,
      variables: { carId: car.id },
    });
    expect(res.body.errors).toBeDefined();
  });

  it('keeps the enquiry count and lets the seller reply once by email', async () => {
    const seller = await registerUser(t, { dealerName: 'Reply Co' });
    const other = await registerUser(t);
    const car = await createCar(t, seller.token);
    const id = await inquire(car.id, 'asker@test.example');
    expect((await listing(seller.token, car.id)).inquiryCount).toBe(1);

    const denied = await t.gql(REPLY, {
      token: other.token,
      variables: { id, input: { status: 'REPLIED', response: 'Mine now' } },
    });
    expect(denied.body.errors).toBeDefined();

    const res = await t.gql(REPLY, {
      token: seller.token,
      variables: { id, input: { status: 'REPLIED', response: 'Yes, come by.' } },
    });
    expect(res.body.errors).toBeUndefined();
    const replied = res.body.data.updateCarInquiry;
    expect(replied.status).toBe('REPLIED');
    expect(replied.sellerResponse).toBe('Yes, come by.');
    // Both times must come from the same clock, or response time is off by the time zone
    const waited = new Date(replied.repliedAt).getTime() - new Date(replied.createdAt).getTime();
    expect(Math.abs(waited)).toBeLessThan(60_000);

    // Saving the same reply again neither re-sends it nor moves the reply time.
    const again = await t.gql(REPLY, {
      token: seller.token,
      variables: { id, input: { status: 'REPLIED', response: 'Yes, come by.' } },
    });
    expect(again.body.data.updateCarInquiry.repliedAt).toBe(replied.repliedAt);
    expect(replies.filter((r) => r.to === 'asker@test.example')).toHaveLength(1);

    await t.gql(`mutation D($id: String!) { deleteCarInquiry(id: $id) }`, { token: seller.token, variables: { id } });
    expect((await listing(seller.token, car.id)).inquiryCount).toBe(0);
  });

  describe('profile', () => {
    const UPDATE = `mutation P($dealerName: String, $dealerAddress: String, $dealerCity: String,
      $dealerPhoneNumber: String, $dealerWebsite: String, $dealerDescription: String,
      $dealerLogoUrl: String, $firstName: String) {
      updateMyProfile(firstName: $firstName, dealerName: $dealerName, dealerAddress: $dealerAddress,
        dealerCity: $dealerCity, dealerPhoneNumber: $dealerPhoneNumber, dealerWebsite: $dealerWebsite,
        dealerDescription: $dealerDescription, dealerLogoUrl: $dealerLogoUrl) {
        id firstName dealerName dealerCity dealerWebsite dealerDescription dealerLogoUrl
      }
    }`;

    const logoFor = (userId: string) =>
      `${process.env.S3_PUBLIC_BASE_URL}/avatars/${userId}/logo.png`;

    async function approvedDealer() {
      const admin = await registerUser(t);
      await t.app.get(getRepositoryToken(User)).update(admin.userId, { role: UserRole.ADMIN });
      const dealer = await registerUser(t, { dealerName: 'Logo Co' });
      await t.gql(
        `mutation S($userId: String!) { updateDealerStatus(userId: $userId, status: APPROVED) { id } }`,
        { token: admin.token, variables: { userId: dealer.userId } },
      );
      return dealer;
    }

    it('saves a dealer profile and logo, shows them publicly and removes the logo', async () => {
      const dealer = await approvedDealer();
      const res = await t.gql(UPDATE, {
        token: dealer.token,
        variables: {
          dealerCity: 'Tetovo',
          dealerWebsite: 'www.example.com',
          dealerDescription: 'Family dealer',
          dealerLogoUrl: logoFor(dealer.userId),
        },
      });
      expect(res.body.errors).toBeUndefined();
      expect(res.body.data.updateMyProfile.dealerWebsite).toBe('https://www.example.com');

      const list = await t.gql(`query { getApprovedDealers { id dealerCity dealerLogoUrl } }`);
      const mine = list.body.data.getApprovedDealers.find((d: { id: string }) => d.id === dealer.userId);
      expect(mine).toMatchObject({ dealerCity: 'Tetovo', dealerLogoUrl: logoFor(dealer.userId) });

      const removed = await t.gql(UPDATE, { token: dealer.token, variables: { dealerLogoUrl: '' } });
      expect(removed.body.data.updateMyProfile.dealerLogoUrl).toBeNull();
      expect(removed.body.data.updateMyProfile.dealerCity).toBe('Tetovo');
    });

    it('rejects a logo from elsewhere, another user’s upload and a script link', async () => {
      const dealer = await approvedDealer();
      for (const variables of [
        { dealerLogoUrl: 'https://evil.example/x.png' },
        { dealerLogoUrl: logoFor('someone-else') },
        { dealerWebsite: 'javascript:alert(1)' },
        { dealerName: '   ' },
      ]) {
        const res = await t.gql(UPDATE, { token: dealer.token, variables });
        expect(res.body.errors).toBeDefined();
      }
    });

    it('ignores dealer fields for a private user', async () => {
      const user = await registerUser(t);
      const res = await t.gql(UPDATE, {
        token: user.token,
        variables: { firstName: 'Ana', dealerName: 'Not A Dealer' },
      });
      expect(res.body.errors).toBeUndefined();
      expect(res.body.data.updateMyProfile).toMatchObject({ firstName: 'Ana', dealerName: null });
    });
  });
});
