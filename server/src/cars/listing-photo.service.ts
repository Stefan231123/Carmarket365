import { Injectable, Logger } from '@nestjs/common';
import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { S3Service } from '../common/s3/s3.service';

export interface ListingPhoto {
  url: string;
  thumbnailUrl: string;
  fileSize: number;
  mimeType: string;
  width: number;
  height: number;
}

const MAX_BYTES = 25 * 1024 * 1024;
const MAX_INPUT_PIXELS = 60_000_000;
const MAX_SIDE = 2560;
const THUMBNAIL_WIDTH = 400;

/** `server/assets` sits at a different depth from `src` and from `dist/src`. */
function assetPath(name: string): string {
  let dir = __dirname;
  while (!existsSync(join(dir, 'assets', name))) {
    const parent = dirname(dir);
    if (parent === dir) throw new Error(`Asset ${name} not found`);
    dir = parent;
  }
  return join(dir, 'assets', name);
}

/**
 * Puts the CarMarket365 logo on photos uploaded by the mobile app. The website
 * does this in the browser (client/lib/watermark.ts); size and position match.
 */
@Injectable()
export class ListingPhotoService {
  private readonly logger = new Logger(ListingPhotoService.name);

  constructor(private readonly s3: S3Service) {}

  /**
   * Replaces a photo the user uploaded with a watermarked copy. Returns null,
   * leaving the original in use, when that is not possible: a listing without
   * the logo is better than a listing without its photo.
   */
  async watermark(url: string, userId: string): Promise<ListingPhoto | null> {
    const folder = `images/${userId}`;
    if (!this.s3.isConfigured() || !this.s3.isUploadIn(folder, url)) return null;

    try {
      const original = await this.download(url);
      const { photo, thumbnail, width, height } = await this.render(original);
      const [photoUrl, thumbnailUrl] = await Promise.all([
        this.s3.putObject(folder, photo, 'image/jpeg'),
        this.s3.putObject(`thumbnails/${userId}`, thumbnail, 'image/jpeg'),
      ]);
      await this.s3.deleteObject(`${folder}/${url.slice(url.lastIndexOf('/') + 1)}`);
      return { url: photoUrl, thumbnailUrl, fileSize: photo.length, mimeType: 'image/jpeg', width, height };
    } catch (err) {
      this.logger.warn(`Photo kept without watermark: ${(err as Error).message}`);
      return null;
    }
  }

  private async download(url: string): Promise<Buffer> {
    const res = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15_000) });
    if (!res.ok) throw new Error(`download failed with HTTP ${res.status}`);
    if (Number(res.headers.get('content-length') ?? 0) > MAX_BYTES) throw new Error('photo is too large');
    const body = Buffer.from(await res.arrayBuffer());
    if (body.length > MAX_BYTES) throw new Error('photo is too large');
    return body;
  }

  private async render(original: Buffer) {
    // Loaded on first use so that a missing native library cannot stop the server
    const { default: sharp } = await import('sharp');

    // rotate() applies the phone's orientation tag, which is lost on re-encoding
    const { data, info } = await sharp(original, { limitInputPixels: MAX_INPUT_PIXELS })
      .rotate()
      .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#ffffff' })
      .toColourspace('srgb')
      .raw()
      .toBuffer({ resolveWithObject: true });
    const { width, height, channels } = info;

    const margin = Math.round(width * 0.025);
    const size = Math.max(1, Math.min(Math.round(width * 0.38), height - 2 * margin));
    const logo = await sharp(assetPath('logo-watermark.png'))
      .resize(size, size, { fit: 'inside' })
      .ensureAlpha()
      .composite([
        // Multiplies the logo's opacity by 0.92
        { input: Buffer.from([0, 0, 0, 235]), raw: { width: 1, height: 1, channels: 4 }, tile: true, blend: 'dest-in' },
      ])
      .png()
      .toBuffer({ resolveWithObject: true });

    const photo = await sharp(data, { raw: { width, height, channels } })
      .composite([
        { input: logo.data, left: margin, top: margin },
        { input: logo.data, left: width - logo.info.width - margin, top: height - logo.info.height - margin },
      ])
      .jpeg({ quality: 90 })
      .toBuffer();
    const thumbnail = await sharp(photo)
      .resize({ width: THUMBNAIL_WIDTH, withoutEnlargement: true })
      .jpeg({ quality: 80 })
      .toBuffer();

    return { photo, thumbnail, width, height };
  }
}
