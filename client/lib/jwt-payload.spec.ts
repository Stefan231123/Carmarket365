import { describe, it, expect } from "vitest";
import { decodeJwtPayload } from "./jwt-payload";

const jwt = (payload: object) => `h.${Buffer.from(JSON.stringify(payload)).toString("base64url")}.s`;

describe("decodeJwtPayload", () => {
  it("keeps Cyrillic and Albanian names intact", () => {
    for (const name of ["Стефан Коцевски", "Ëndrit Çela"]) expect(decodeJwtPayload(jwt({ name })).name).toBe(name);
  });
  it("handles every base64url character", () => {
    // Plain atob() threw on the "-" and "_" this produces
    for (let i = 0; i < 300; i++) expect(decodeJwtPayload(jwt({ i, name: "Љубов Ќосе ??>>" + i })).i).toBe(i);
  });
});
