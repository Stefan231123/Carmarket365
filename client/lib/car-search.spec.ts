import { describe, it, expect } from "vitest";
import { matchesKeywords } from "./car-search";

const car = { make: "Škoda", model: "Octavia", year: 2019, description: "Редовно сервисирана", location: "Tetovo" };

describe("matchesKeywords", () => {
  it.each(["", "octavia", "skoda octavia", "Octavia 2019", "сервисирана", "Тетово"])("finds %j", (q) => expect(matchesKeywords(car, q)).toBe(true));
  it.each(["golf", "skoda golf", "2018"])("rejects %j", (q) => expect(matchesKeywords(car, q)).toBe(false));
});
