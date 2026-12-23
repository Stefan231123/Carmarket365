import { createTestApp, TestApp, registerUser } from './app.helper';

/** Requests exactly as released versions of the mobile app send them. */
describe('Mobile app requests', () => {
  let t: TestApp;

  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(async () => {
    await t.close();
  });

  const MY_LISTINGS = `query GetMyListings {
    getMyListings {
      id make model year price mileage fuelType transmission location condition
      isAvailable viewCount favoriteCount inquiryCount createdAt soldAt expiresAt
      images { id url isMain sortOrder }
    }
  }`;

  it('shows sellers their own listings', async () => {
    const seller = await registerUser(t);
    const created = await t.gql(
      `mutation C($input: CreateCarInput!) { createCar(input: $input) { id } }`,
      {
        token: seller.token,
        variables: {
          input: {
            make: 'Skoda', model: 'Octavia', year: 2019, price: 14500, mileage: 98000,
            fuelType: 'DIESEL', transmission: 'MANUAL', condition: 'USED', vehicleType: 'CAR',
            location: 'Tetovo', features: [], safetyFeatures: [],
          },
        },
      },
    );
    expect(created.body.errors).toBeUndefined();

    const mine = await t.gql(MY_LISTINGS, { token: seller.token });
    expect(mine.body.errors).toBeUndefined();
    expect(mine.body.data.getMyListings).toEqual([
      expect.objectContaining({ id: created.body.data.createCar.id, isAvailable: true, expiresAt: null }),
    ]);
  });
});
