import { getRepositoryToken } from '@nestjs/typeorm';
import { createTestApp, TestApp, registerUser } from './app.helper';
import { User, DealerStatus } from '../src/users/user.entity';

/** The public dealer list offers business fields only. */
describe('Public dealer directory', () => {
  let t: TestApp;
  let dealerId: string;

  beforeAll(async () => {
    t = await createTestApp();
    ({ userId: dealerId } = await registerUser(t, { dealerName: 'Directory Motors' }));
    await t.app.get(getRepositoryToken(User)).update(dealerId, {
      dealerStatus: DealerStatus.APPROVED,
      phone: '+38970000000',
      dealerPhoneNumber: '+38923000000',
      dealerCity: 'Skopje',
      dealerBusinessNumber: 'BN-1',
      dealerLicenseNumber: 'LN-1',
    });
  });
  afterAll(async () => {
    await t.close();
  });

  it.each([
    'email',
    'phone',
    'name',
    'role',
    'authProvider',
    'isActive',
    'isEmailVerified',
    'lastLoginAt',
    'languagePreference',
    'countryPreference',
    'cookieConsent',
    'cookieConsentAt',
    'marketingEmailsEnabled',
    'smsNotificationsEnabled',
    'dealerBusinessNumber',
    'dealerLicenseNumber',
    'dealerApprovedAt',
    'updatedAt',
    'cars { id }',
    'savedCars { id }',
    'searchAlerts { id }',
  ])('does not offer %s', async (field) => {
    const res = await t.gql(`{ getApprovedDealers { id ${field} } }`);
    expect(res.body.errors?.[0]?.message).toMatch(/Cannot query field/);
    expect(res.body.data?.getApprovedDealers).toBeUndefined();
  });

  // The fields each shipped client asks for. Installed mobile apps cannot be
  // updated in step with the server, so removing one of these breaks them.
  it.each([
    [
      'website list',
      'id firstName lastName dealerName dealerDescription dealerAddress dealerCity dealerRegion dealerCountry dealerLogoUrl dealerPhoneNumber dealerWebsite dealerStatus createdAt',
    ],
    [
      'website dealer page',
      'id dealerName dealerDescription dealerAddress dealerCity dealerRegion dealerPostalCode dealerCountry dealerLogoUrl dealerPhoneNumber dealerWebsite dealerWorkingHours dealerServices',
    ],
    ['mobile app', 'id dealerName firstName lastName dealerCity dealerCountry dealerLogoUrl dealerServices'],
  ])('still answers the %s query', async (_client, fields) => {
    const res = await t.gql(`{ getApprovedDealers { ${fields} } }`);
    expect(res.body.errors).toBeUndefined();
    const dealer = res.body.data.getApprovedDealers.find((d: { id: string }) => d.id === dealerId);
    expect(dealer).toMatchObject({ dealerName: 'Directory Motors', dealerCity: 'Skopje' });
  });
});
