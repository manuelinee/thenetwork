import { describe, expect, test } from "vitest";
import { buttonPageLink } from "../src/links.ts";

describe("buttonPageLink base handling", () => {
  test("a query or fragment on the base does not swallow the token path", () => {
    expect(buttonPageLink("T-234567", "https://ntwrk.party?src=sms")).toBe("https://ntwrk.party/t/T-234567");
    expect(buttonPageLink("T-234567", "https://ntwrk.party#top")).toBe("https://ntwrk.party/t/T-234567");
    expect(buttonPageLink("T-234567", "https://ntwrk.party/app/?src=sms#top")).toBe("https://ntwrk.party/app/t/T-234567");
  });

  test("trailing slashes on the base do not double the path separator", () => {
    expect(buttonPageLink("T-234567", "https://ntwrk.party//")).toBe("https://ntwrk.party/t/T-234567");
    expect(buttonPageLink("T-234567", "https://ntwrk.party/")).toBe("https://ntwrk.party/t/T-234567");
    expect(buttonPageLink("T-234567")).toBe("https://ntwrk.party/t/T-234567");
  });

  test("a base carrying userinfo is still refused, not silently stripped", () => {
    expect(() => buttonPageLink("T-234567", "https://evil.com@ntwrk.party")).toThrow(/userinfo/i);
  });
});
