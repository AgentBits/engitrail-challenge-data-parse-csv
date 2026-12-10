import { expect, it } from "vitest";
import { parseCsv, parseRecords } from "../../../src/csv";

it("parseCsv turns a simple file into rows keyed by the header", () => {
  expect(parseCsv("id,name,city\n1,Ada,Leeds\n2,Ben,York\n")).toEqual([
    { id: "1", name: "Ada", city: "Leeds" },
    { id: "2", name: "Ben", city: "York" },
  ]);
});

it("a quoted field can hold a comma", () => {
  expect(parseRecords('name,note\n"Carter, Ben","hi"\n')).toEqual([
    { line: 1, fields: ["name", "note"] },
    { line: 2, fields: ["Carter, Ben", "hi"] },
  ]);
});

it("a row with too few fields is an error that names its line", () => {
  expect(() => parseCsv("id,name\n1,Ada\n2\n")).toThrow("Line 3: expected 2 fields, found 1");
});
