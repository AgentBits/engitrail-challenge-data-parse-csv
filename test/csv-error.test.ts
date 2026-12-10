import { expect, it } from "vitest";
import { CsvError } from "../src/csv";

it("CsvError puts the line number first in its message", () => {
  const error = new CsvError(7, "expected 3 fields, found 2");
  expect(error).toBeInstanceOf(Error);
  expect(error.message).toBe("Line 7: expected 3 fields, found 2");
  expect(error.line).toBe(7);
  expect(error.name).toBe("CsvError");
});
