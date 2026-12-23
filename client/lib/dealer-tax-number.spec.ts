import { describe, it, expect } from "vitest";
import { isValidDealerTaxNumber, normalizeTaxNumber } from "./dealer-tax-number";
import { mkTranslations } from "../../shared/translations/mk";
import { sqTranslations } from "../../shared/translations/sq";
import { enTranslations } from "../../shared/translations/en";

describe("dealer tax number", () => {
  it.each(["MK4030001234567", "4030001234567", "mk 4030001234567", "K31234567A", "ALK31234567A"])("accepts %s", (n) => {
    expect(isValidDealerTaxNumber(n)).toBe(true);
  });
  it.each(["", "MK12345678", "403000123456", "MK40300012345678", "K3123456A", "hello"])("refuses %s", (n) => {
    expect(isValidDealerTaxNumber(n)).toBe(false);
  });
  it("stores a clean number", () => {
    expect(normalizeTaxNumber(" mk 4030-001.234567 ")).toBe("MK4030001234567");
  });
  // The old rule refused the very example the form suggested.
  it.each([mkTranslations, sqTranslations, enTranslations])("accepts the example shown in the form", (tr) => {
    expect(isValidDealerTaxNumber((tr as any).auth.vatNumberPlaceholder)).toBe(true);
  });
});
