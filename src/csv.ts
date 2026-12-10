// A small CSV reader. Your work is the two functions marked "build me" at the bottom.
// CsvError is already built: use it for every error, so each message starts with its line number.

/** One record (one row of the file) and the line of the file it starts on (the first line is 1). */
export interface CsvRecord {
  line: number;
  fields: string[];
}

/** One data row, keyed by the header's column names. */
export type Row = Record<string, string>;

/** An error in the file. The message always reads "Line <n>: <detail>". */
export class CsvError extends Error {
  readonly line: number;

  constructor(line: number, detail: string) {
    super(`Line ${line}: ${detail}`);
    this.name = "CsvError";
    this.line = line;
  }
}

/**
 * Build me. Splits CSV text into records, following the rules in the README.
 *
 * Hints:
 * - Walk the text one character at a time, and keep the field you're building in a string.
 * - Keep one flag: am I inside quotes? Outside quotes, a comma ends the field and "\n" or "\r\n"
 *   ends the record. Inside quotes, both are just part of the value.
 * - Inside quotes, a `"` either closes the quotes or, if the next character is also `"`, stands for
 *   one quote character in the value (skip the second one).
 * - Count every "\n" you pass, inside quotes too, so you know which line each record starts on.
 * - Remember the line a quoted field opened on: that's the line to report if it's never closed.
 * - Don't forget the last field and record when the text ends without a line break.
 */
export function parseRecords(text: string): CsvRecord[] {
  throw new Error("parseRecords isn't built yet");
}

/**
 * Build me. Reads CSV text whose first record is the header, and returns one Row per data record.
 *
 * Hints:
 * - Let parseRecords do the splitting; this function only checks the shape.
 * - The header decides how many fields every row must have.
 * - A Set is a quick way to spot a column name you've seen before.
 */
export function parseCsv(text: string): Row[] {
  throw new Error("parseCsv isn't built yet");
}
