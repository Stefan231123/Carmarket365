import { createTestApp, TestApp, registerUser, createCar } from './app.helper';
import { EmailService, EmailTemplate } from '../src/common/email/email.service';

describe('Price drop email', () => {
  let t: TestApp;
  let sent: jest.SpyInstance<Promise<boolean>, [EmailTemplate]>;

  beforeAll(async () => {
    t = await createTestApp();
    sent = jest.spyOn(t.app.get(EmailService), 'sendEmail').mockResolvedValue(true);
  });
  afterAll(async () => {
    await t.close();
  });

  const SAVE = `mutation S($carId: String!) { saveCar(carId: $carId) { id } }`;
  const LANGUAGE = `mutation L($languageCode: String!) { updateLanguagePreference(languageCode: $languageCode) { id } }`;
  const PRICE = `mutation P($id: String!, $input: UpdateCarInput!) { updateCar(id: $id, input: $input) { id price } }`;

  it('writes to each saver in their own language, Macedonian if none is stored', async () => {
    const seller = await registerUser(t);
    const car = await createCar(t, seller.token);

    const savers: Record<string, string> = {};
    for (const code of ['none', 'sq', 'en']) {
      const buyer = await registerUser(t);
      savers[code] = buyer.email;
      const saved = await t.gql(SAVE, { token: buyer.token, variables: { carId: car.id } });
      expect(saved.body.errors).toBeUndefined();
      if (code !== 'none') {
        const set = await t.gql(LANGUAGE, { token: buyer.token, variables: { languageCode: code } });
        expect(set.body.errors).toBeUndefined();
      }
    }

    sent.mockClear();
    const res = await t.gql(PRICE, { token: seller.token, variables: { id: car.id, input: { price: 1000 } } });
    expect(res.body.errors).toBeUndefined();

    // The emails are sent after the response
    const priceDrops = () => sent.mock.calls.map(([mail]) => mail).filter((m) => m.html.includes('line-through'));
    for (let i = 0; i < 50 && priceDrops().length < 3; i++) await new Promise((r) => setTimeout(r, 100));

    const subjectFor = (email: string) => priceDrops().find((m) => m.to === email)?.subject;
    expect(subjectFor(savers.none)).toMatch(/^Намалена цена/);
    expect(subjectFor(savers.sq)).toMatch(/^U ul çmimi/);
    expect(subjectFor(savers.en)).toMatch(/^Price drop/);
  });
});
