import { describe, expect, it } from "vitest";
import { formatBytes, formatNumberCompact, initialsFromName, truncate } from "./format";

describe("formatNumberCompact", () => {
  it("leaves small numbers untouched", () => {
    expect(formatNumberCompact(42)).toBe("42");
  });

  it("compacts thousands", () => {
    expect(formatNumberCompact(12500)).toBe("12.5k");
  });

  it("compacts millions", () => {
    expect(formatNumberCompact(2_300_000)).toBe("2.3M");
  });
});

describe("formatBytes", () => {
  it("formats zero bytes", () => {
    expect(formatBytes(0)).toBe("0 B");
  });

  it("formats kilobytes", () => {
    expect(formatBytes(2048)).toBe("2.0 KB");
  });
});

describe("truncate", () => {
  it("returns the original string when under the limit", () => {
    expect(truncate("short", 10)).toBe("short");
  });

  it("truncates and appends an ellipsis when over the limit", () => {
    expect(truncate("a very long string", 8)).toBe("a very…");
  });
});

describe("initialsFromName", () => {
  it("returns two letters for a single-word name", () => {
    expect(initialsFromName("Ada")).toBe("AD");
  });

  it("returns first and last initials for a multi-word name", () => {
    expect(initialsFromName("Ada Lovelace")).toBe("AL");
  });
});
