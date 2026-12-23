import { getLocationName } from '@shared/locations';

// "Škoda" is found by "skoda", "Citroën" by "citroen"
const plain = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

interface SearchableCar {
  make?: string | null;
  model?: string | null;
  year?: number | null;
  description?: string | null;
  location?: string | null;
}

/** True when every typed word appears somewhere in the listing. */
export function matchesKeywords(car: SearchableCar, query: string): boolean {
  const words = plain(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const places = car.location ? ['mk', 'sq', 'en'].map((lang) => getLocationName(car.location, lang)) : [];
  const text = plain([car.make, car.model, car.year, car.description, car.location, ...places].filter(Boolean).join(' '));
  return words.every((word) => text.includes(word));
}
