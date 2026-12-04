import { describe, expect, it } from "vitest";

import { cleanText } from "../src/profanity.js";

describe("cleanText", () => {
  it("replaces profanity with asterisks", () => {
    expect(cleanText("you are a boobs")).toBe("you are a *****");
  });

  it("keeps clean text unchanged", () => {
    expect(cleanText("hello world")).toBe("hello world");
  });
});
