const {
  validateRegisterInput,
  validateLoginInput
} = require("../services/authService");

describe("Auth Service Validation", () => {
  test("should reject username shorter than 3 characters", () => {
    const result = validateRegisterInput("ab", "user@test.com", "123456");
    expect(result).toBe("Username must be at least 3 characters.");
  });

  test("should reject invalid email during registration", () => {
    const result = validateRegisterInput("user1", "wrongemail", "123456");
    expect(result).toBe("Valid email is required.");
  });

  test("should reject short password", () => {
    const result = validateRegisterInput("user1", "user@test.com", "123");
    expect(result).toBe("Password must be at least 6 characters.");
  });

  test("should accept valid registration input", () => {
    const result = validateRegisterInput("user1", "user@test.com", "123456");
    expect(result).toBe(null);
  });

  test("should reject login with invalid email", () => {
    const result = validateLoginInput("wrongemail", "123456");
    expect(result).toBe("Valid email is required.");
  });

  test("should accept valid login input", () => {
    const result = validateLoginInput("user@test.com", "123456");
    expect(result).toBe(null);
  });
});