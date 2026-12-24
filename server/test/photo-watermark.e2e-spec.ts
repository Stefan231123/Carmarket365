import sharp from 'sharp';
import { createTestApp, TestApp, registerUser, createCar } from './app.helper';
import { S3Service } from '../src/common/s3/s3.service';

const BASE = 'https://images.test.example';

describe('Watermark on photos from the mobile app', () => {
  let t: TestApp;
  const stored = new Map<string, Buffer>();
  let s3: S3Service;
  let realFetch: typeof fetch;

  beforeAll(async () => {
    process.env.S3_PUBLIC_BASE_URL = BASE;
    t = await createTestApp();
    s3 = t.app.get(S3Service, { strict: false });
    jest.spyOn(s3, 'isConfigured').mockReturnValue(true);
    let n = 0;
    jest.spyOn(s3, 'putObject').mockImplementation(async (folder, body) => {
      const url = `${BASE}/${folder}/made-${++n}.jpg`;
      stored.set(url, body);
      return url;
    });
    jest.spyOn(s3, 'deleteObject').mockImplementation(async (key) => void stored.delete(`${BASE}/${key}`));
    realFetch = global.fetch;
    global.fetch = (async (url: string) => {
      const body = stored.get(String(url));
      return body ? new Response(new Uint8Array(body)) : new Response('', { status: 404 });
    }) as typeof fetch;
  });
  afterAll(async () => {
    global.fetch = realFetch;
    delete process.env.S3_PUBLIC_BASE_URL;
    await t.close();
  });

  const grey = (width: number, height: number, orientation?: number) => {
    const img = sharp({ create: { width, height, channels: 3, background: '#808080' } }).jpeg();
    return (orientation ? img.withMetadata({ orientation }) : img).toBuffer();
  };
  const add = async (token: string, carId: string, url: string, addWatermark?: boolean) => {
    const res = await t.gql(
      `mutation I($input: CreateCarImageInput!) { createCarImage(input: $input) { url thumbnailUrl width height } }`,
      { token, variables: { input: { carId, url, ...(addWatermark === undefined ? {} : { addWatermark }) } } },
    );
    expect(res.body.errors).toBeUndefined();
    return res.body.data.createCarImage;
  };
  /** How far a region is from the plain grey it started as. */
  const changed = async (photo: Buffer, left: number, top: number, width: number, height: number) => {
    const { channels } = await sharp(await sharp(photo).extract({ left, top, width, height }).toBuffer()).stats();
    return Math.max(...channels.map((c) => c.stdev));
  };

  it('marks two corners, turns the photo upright and removes the original', async () => {
    const seller = await registerUser(t);
    const car = await createCar(t, seller.token);
    const original = `${BASE}/images/${seller.userId}/photo.jpg`;
    stored.set(original, await grey(800, 600, 6)); // held sideways: shown as 600x800

    const image = await add(seller.token, car.id, original, true);

    expect(image).toMatchObject({ width: 600, height: 800 });
    expect(image.url).not.toBe(original);
    expect(stored.has(original)).toBe(false);
    const photo = stored.get(image.url)!;
    expect(await sharp(photo).metadata()).toMatchObject({ width: 600, height: 800, format: 'jpeg' });
    expect(await changed(photo, 15, 15, 228, 228)).toBeGreaterThan(5); // top left
    expect(await changed(photo, 357, 557, 228, 228)).toBeGreaterThan(5); // bottom right
    expect(await changed(photo, 357, 15, 228, 228)).toBeLessThan(2); // top right stays clean
    expect(stored.has(image.thumbnailUrl)).toBe(true);
  });

  it('copes with a very wide photo', async () => {
    const seller = await registerUser(t);
    const car = await createCar(t, seller.token);
    const original = `${BASE}/images/${seller.userId}/wide.jpg`;
    stored.set(original, await grey(2000, 300));
    expect((await add(seller.token, car.id, original, true)).url).not.toBe(original);
  });

  it('keeps the original when it cannot be read, or belongs to someone else, or was not asked for', async () => {
    const seller = await registerUser(t);
    const other = await registerUser(t);
    const car = await createCar(t, seller.token);

    const broken = `${BASE}/images/${seller.userId}/broken.jpg`;
    stored.set(broken, Buffer.from('not a photo'));
    expect((await add(seller.token, car.id, broken, true)).url).toBe(broken);
    expect(stored.has(broken)).toBe(true);

    const foreign = `${BASE}/images/${other.userId}/theirs.jpg`;
    stored.set(foreign, await grey(400, 300));
    expect((await add(seller.token, car.id, foreign, true)).url).toBe(foreign);
    expect(stored.has(foreign)).toBe(true);

    const website = `${BASE}/images/${seller.userId}/website.jpg`;
    stored.set(website, await grey(400, 300));
    expect((await add(seller.token, car.id, website)).url).toBe(website);
  });
});
