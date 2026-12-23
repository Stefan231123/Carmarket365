import { DataSource } from 'typeorm';
import { createTestApp, TestApp, registerUser, createCar } from './app.helper';
import { CarView } from '../src/cars/car-view.entity';
import { CarViewsService, VISITOR_DATA_RETENTION_DAYS } from '../src/cars/car-views.service';

/**
 * The privacy policy says IP addresses and browser details on listing views
 * are removed after VISITOR_DATA_RETENTION_DAYS. This checks the job does it.
 */
describe('Visitor data retention', () => {
  let t: TestApp;
  beforeAll(async () => { t = await createTestApp(); });
  afterAll(async () => { await t.close(); });

  it('clears IP and browser details from old views only', async () => {
    const seller = await registerUser(t);
    const car = await createCar(t, seller.token);
    const views = t.app.get(DataSource).getRepository(CarView);
    const day = 24 * 60 * 60 * 1000;
    const old = await views.save(views.create({ carId: car.id, ipAddress: '203.0.113.7', userAgent: 'old-browser' } as any)) as unknown as CarView;
    const recent = await views.save(views.create({ carId: car.id, ipAddress: '203.0.113.8', userAgent: 'new-browser' } as any)) as unknown as CarView;
    await views.update(old.id, { createdAt: new Date(Date.now() - (VISITOR_DATA_RETENTION_DAYS + 1) * day) } as any);

    await t.app.get(CarViewsService).scrubOldVisitorData();

    const oldAfter = (await views.findOne({ where: { id: old.id } })) as CarView;
    const recentAfter = (await views.findOne({ where: { id: recent.id } })) as CarView;
    expect(oldAfter.ipAddress).toBeNull();
    expect(oldAfter.userAgent).toBeNull();
    expect(recentAfter.ipAddress).toBe('203.0.113.8');
  });
});
