import { describe, it, expect } from "vitest";
import { CITIES_AL, CITIES_XK, MUNICIPALITIES_MK, getLocationName, resolveLocation } from "./locations";

describe("locations", () => {
  it("shows a stored location in the reader's language", () => {
    expect(getLocationName("Kochani", "mk")).toBe("Кочани");
    expect(getLocationName("Vlore", "sq")).toBe("Vlorë");
    expect(getLocationName("City of Skopje", "mk")).toBe("Скопје");
    expect(getLocationName("Kochani", "en")).toBe("Kochani");
  });
  it("leaves unknown places alone", () => {
    expect(getLocationName("Berlin", "mk")).toBe("Berlin");
    expect(getLocationName(undefined, "mk")).toBe("");
    expect(resolveLocation("Berlin")).toBe("Berlin");
  });
  it.each([["Скопје", "City of Skopje"], ["skopje", "City of Skopje"], ["Shkup", "City of Skopje"], ["Тетов", "Tetovo"], ["Durrës", "Durres"]])(
    "finds %s", (typed, value) => expect(resolveLocation(typed)).toBe(value));
  it("has pure Cyrillic Macedonian names and unique values", () => {
    const all = [...MUNICIPALITIES_MK, ...CITIES_AL, ...CITIES_XK];
    for (const l of all) expect(l.mk).toMatch(/^[\u0400-\u04FF -]+$/);
    expect(new Set(all.map((l) => l.value)).size).toBe(all.length);
  });
});
