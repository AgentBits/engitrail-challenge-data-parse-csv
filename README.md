# EngiTrail data challenge: Read a CSV file properly

A practice challenge from the [EngiTrail](https://engitrail.com) data track. Level: **Beginner**.
Interview type: **coding**.

## The problem

A running club exports its member list from a sign-up form as a CSV file. Someone wrote a quick
reader that splits each line on `\n` and each field on `,`. It worked until a member typed
`Carter, Ben` as their name and another left a two-line note: now names land in the wrong
columns and notes break rows in half, and nobody notices until the newsletter goes out wrong.

Build a proper CSV reader in `src/csv.ts`. It's one file with two functions to write:

- `parseRecords(text)` splits the text into records. Each record is `{ line, fields }`, where
  `line` is the line of the file the record starts on (the first line is 1).
- `parseCsv(text)` treats the first record as the header and returns one object per data row,
  keyed by the column names, for example `{ id: "1", name: "Ada" }`. Every value is a string.

The rules follow [RFC 4180](https://www.rfc-editor.org/rfc/rfc4180), the closest thing CSV has to a
standard:

| Rule                 | What it means                                                                                                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fields               | A comma separates fields. Values are kept exactly, spaces included: don't trim.                                                                                           |
| Records              | A line break ends a record. Both `\n` and `\r\n` count as one line break, and neither is part of a value.                                                                 |
| Quoted fields        | A field that starts with `"` is quoted. Inside it, commas, `\n` and `\r\n` are part of the value, kept exactly as written. The quotes around the field aren't part of it. |
| Escaped quotes       | Inside a quoted field, `""` stands for one `"`. So `"say ""hi"""` is the value `say "hi"`.                                                                                |
| Empty fields         | `a,,c` has an empty middle field, `a,b,` has an empty last field, and `""` is an empty field.                                                                             |
| Blank lines          | A completely empty line (outside quotes) is skipped, so one line break at the end of the file adds nothing. Empty text has no records.                                    |
| Line numbers         | Count every line break, including those inside quoted fields. A record's `line` is the line its first character is on.                                                    |
| Header               | `parseCsv` uses the first record as the column names. A file with only a header, or no records at all, has no rows.                                                       |
| A `"` inside a field | A `"` in the middle of a field that didn't start with one is just a character: `5" screen` is the value `5" screen`.                                                      |

## Errors

Throw a `CsvError` (already built in `src/csv.ts`) for each of these. Its message is always
`Line <n>: <detail>`, with exactly this wording:

| Problem                                                                          | Function                      | Message                                         |
| -------------------------------------------------------------------------------- | ----------------------------- | ----------------------------------------------- |
| A data row has a different number of fields from the header                      | `parseCsv`                    | `Line 4: expected 3 fields, found 2`            |
| A column name appears twice in the header                                        | `parseCsv`                    | `Line 1: duplicate column name "email"`         |
| A quoted field is still open when the text ends                                  | `parseRecords` and `parseCsv` | `Line 2: a quoted field is never closed`        |
| Something other than `,` or a line break follows a closing quote, as in `"Ada"x` | `parseRecords` and `parseCsv` | `Line 5: unexpected text after a closing quote` |

The line is the one the problem is on: for a wrong number of fields, the line the row starts on;
for a quote never closed, the line the quote opened on; for text after a closing quote, the line
that text is on.

## Constraints

- Change only `src/csv.ts`, and keep the names and types of its exports.
- Use plain TypeScript: no CSV package or other dependency.
- Read the text one character at a time (or something just as careful). Splitting on `\n` and `,`
  first can't work, because quoted fields can hold both.
- Report every error with `CsvError` and the exact wording above, so the club knows which line to
  fix.

## Done means

- Quoted fields keep their commas, line breaks (`\n` or `\r\n`) and escaped quotes, without the
  surrounding quotes.
- Records end at `\n` or `\r\n`, values never end in a stray `\r`, blank lines are skipped and
  spaces are kept.
- Each record's `line` is right, even after a field that spans several lines.
- A ragged row, a duplicate column name, an unclosed quote and text after a closing quote each throw
  the exact error above, with the right line.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the two functions
npm run typecheck
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
