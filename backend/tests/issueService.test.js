const {
  validateIssueInput
} = require("../services/issueService");

describe("Issue Service Validation", () => {
  test("should reject short title", () => {
    const result = validateIssueInput(
      "ab",
      "Valid description",
      "High",
      "Open",
      "Mohamad"
    );

    expect(result).toBe("Title must be at least 3 characters.");
  });

  test("should reject short description", () => {
    const result = validateIssueInput(
      "Login bug",
      "bad",
      "High",
      "Open",
      "Mohamad"
    );

    expect(result).toBe("Description must be at least 5 characters.");
  });

  test("should reject invalid priority", () => {
    const result = validateIssueInput(
      "Login bug",
      "Valid description",
      "Urgent",
      "Open",
      "Mohamad"
    );

    expect(result).toBe("Priority must be Low, Medium, or High.");
  });

  test("should reject invalid status", () => {
    const result = validateIssueInput(
      "Login bug",
      "Valid description",
      "High",
      "Started",
      "Mohamad"
    );

    expect(result).toBe("Status must be Open, In Progress, or Closed.");
  });

  test("should reject short assignedTo value", () => {
    const result = validateIssueInput(
      "Login bug",
      "Valid description",
      "High",
      "Open",
      "M"
    );

    expect(result).toBe("Assigned To must be at least 2 characters.");
  });

  test("should accept valid issue input", () => {
    const result = validateIssueInput(
      "Login bug",
      "Login button does not respond",
      "High",
      "Open",
      "Mohamad"
    );

    expect(result).toBe(null);
  });
});