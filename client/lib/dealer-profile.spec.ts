import { describe, it, expect } from "vitest";
import { dealerAddressLine, vehicleCategory, websiteHref } from "./dealer-profile";

describe("vehicleCategory", () => {
  it("separates motorcycles and trucks from everything else", () => {
    expect(vehicleCategory("MOTORCYCLE")).toBe("motorcycle");
    expect(vehicleCategory("TRUCK")).toBe("truck");
    expect(vehicleCategory("SUV")).toBe("car");
    expect(vehicleCategory(undefined)).toBe("car");
  });
});

describe("dealerAddressLine", () => {
  it("joins only the parts the dealer filled in", () => {
    expect(dealerAddressLine({ id: "1", dealerAddress: "Partizanska 1, 1000", dealerCity: "Skopje" }))
      .toBe("Partizanska 1, 1000, Skopje");
    expect(dealerAddressLine({ id: "1" })).toBe("");
  });

  it("does not repeat a part already in the address", () => {
    expect(dealerAddressLine({
      id: "1",
      dealerAddress: "Partizanska 1, 1000",
      dealerPostalCode: "1000",
      dealerCity: "Skopje",
    })).toBe("Partizanska 1, 1000, Skopje");
  });
});

describe("websiteHref", () => {
  it("adds https to a bare domain and keeps http(s) links", () => {
    expect(websiteHref("example.mk")).toBe("https://example.mk/");
    expect(websiteHref("http://example.mk/cars")).toBe("http://example.mk/cars");
  });

  it("refuses anything that is not a web address", () => {
    expect(websiteHref("javascript:alert(1)")).toBeNull();
    expect(websiteHref("data:text/html,x")).toBeNull();
    expect(websiteHref("  ")).toBeNull();
    expect(websiteHref(null)).toBeNull();
  });
});
