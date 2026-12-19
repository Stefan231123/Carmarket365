/** Wording for the "price dropped on a saved car" email, per language. */
const COPY = {
  mk: {
    subject: (car: string) => `Намалена цена на зачуван автомобил: ${car}`,
    heading: 'Цената на зачуван автомобил е намалена!',
    greeting: 'Здраво',
    body: (car: string) => `Цената на ${car}, кој го зачувавте, е намалена.`,
    save: (amount: string, percent: number) => `Заштедувате €${amount} (${percent}% помалку)`,
    button: 'Погледнете го огласот',
    rights: 'Сите права се задржани.',
    text: (car: string, was: string, now: string, saved: string, url: string) =>
      `Намалена цена на „${car}“: беше €${was}, сега €${now} (заштедувате €${saved}). Погледнете: ${url}`,
    numbers: 'de-DE',
  },
  sq: {
    subject: (car: string) => `U ul çmimi i një makine të ruajtur: ${car}`,
    heading: 'U ul çmimi i një makine që keni ruajtur!',
    greeting: 'Përshëndetje',
    body: (car: string) => `Çmimi i ${car}, të cilën e keni ruajtur, është ulur.`,
    save: (amount: string, percent: number) => `Kurseni €${amount} (${percent}% më lirë)`,
    button: 'Shiko shpalljen',
    rights: 'Të gjitha të drejtat e rezervuara.',
    text: (car: string, was: string, now: string, saved: string, url: string) =>
      `U ul çmimi i „${car}“: ishte €${was}, tani €${now} (kurseni €${saved}). Shikoni: ${url}`,
    numbers: 'de-DE',
  },
  en: {
    subject: (car: string) => `Price drop on a saved car: ${car}`,
    heading: 'Price dropped on a car you saved!',
    greeting: 'Hi',
    body: (car: string) => `The price on ${car}, which you saved, has been reduced.`,
    save: (amount: string, percent: number) => `Save €${amount} (${percent}% off)`,
    button: 'View Listing',
    rights: 'All rights reserved.',
    text: (car: string, was: string, now: string, saved: string, url: string) =>
      `Price drop on "${car}": was €${was}, now €${now} (save €${saved}). View: ${url}`,
    numbers: 'en-US',
  },
};

export interface PriceDrop {
  name: string;
  carTitle: string;
  oldPrice: number;
  newPrice: number;
  carUrl: string;
}

const escapeHtml = (input: string) =>
  input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/**
 * Macedonian is the default: it is what the website and app show until the user
 * picks another language, so most users have no preference stored.
 */
export function priceDropEmail(language: string | undefined | null, drop: PriceDrop) {
  const lang = language === 'sq' || language === 'en' ? language : 'mk';
  const copy = COPY[lang];
  const money = (n: number) => n.toLocaleString(copy.numbers);
  const saved = Math.round(drop.oldPrice - drop.newPrice);
  const percent = Math.round(((drop.oldPrice - drop.newPrice) / drop.oldPrice) * 100);
  const car = `<strong>${escapeHtml(drop.carTitle)}</strong>`;
  const name = drop.name ? ' ' + escapeHtml(drop.name) : '';

  return {
    subject: copy.subject(drop.carTitle),
    html: `
        <div lang="${lang}" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #000; padding: 24px; text-align: center;">
            <h1 style="color: #fff; margin: 0; font-size: 24px;">CarMarket365</h1>
          </div>
          <div style="padding: 32px 24px;">
            <h2 style="color: #111;">${copy.heading}</h2>
            <p style="color: #555; line-height: 1.6;">${copy.greeting}${name},</p>
            <p style="color: #555; line-height: 1.6;">
              ${copy.body(car)}
            </p>
            <div style="background: #f0fdf4; border-radius: 12px; padding: 20px; margin: 20px 0; text-align: center;">
              <p style="margin: 0 0 4px; color: #999; text-decoration: line-through; font-size: 18px;">€${money(drop.oldPrice)}</p>
              <p style="margin: 0; color: #16a34a; font-size: 28px; font-weight: bold;">€${money(drop.newPrice)}</p>
              <p style="margin: 8px 0 0; color: #16a34a; font-size: 14px;">${copy.save(money(saved), percent)}</p>
            </div>
            <div style="text-align: center; margin: 32px 0;">
              <a href="${drop.carUrl}" style="display: inline-block; background: #000; color: #fff; padding: 14px 40px; border-radius: 24px; text-decoration: none; font-weight: bold;">
                ${copy.button}
              </a>
            </div>
          </div>
          <div style="background: #f5f5f5; padding: 16px 24px; text-align: center; color: #999; font-size: 12px;">
            &copy; ${new Date().getFullYear()} CarMarket365. ${copy.rights}
          </div>
        </div>
      `,
    text: copy.text(drop.carTitle, money(drop.oldPrice), money(drop.newPrice), money(saved), drop.carUrl),
  };
}
