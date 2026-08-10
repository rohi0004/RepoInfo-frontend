import { describe, expect, it } from "vitest";
import { loginSchema, registerSchema } from "./validation";

describe("loginSchema", () => {
  it("accepts a valid email and password", () => {
    const result = loginSchema.safeParse({
      email: "ada@example.com",
      password: "secret123",
      rememberMe: true,
    });
    expect(result.success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const result = loginSchema.safeParse({
      email: "not-an-email",
      password: "secret123",
      rememberMe: false,
    });
    expect(result.success).toBe(false);
  });
});

describe("registerSchema", () => {
  const validPayload = {
    displayName: "Ada Lovelace",
    username: "ada",
    email: "ada@example.com",
    password: "Secret123",
    confirmPassword: "Secret123",
    acceptTerms: true as const,
  };

  it("accepts a fully valid payload", () => {
    expect(registerSchema.safeParse(validPayload).success).toBe(true);
  });

  it("rejects mismatched passwords", () => {
    const result = registerSchema.safeParse({
      ...validPayload,
      confirmPassword: "Different123",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a password without an uppercase letter", () => {
    const result = registerSchema.safeParse({
      ...validPayload,
      password: "secret123",
      confirmPassword: "secret123",
    });
    expect(result.success).toBe(false);
  });
});
