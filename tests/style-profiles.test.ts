import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";

const profilesDir = join(
  import.meta.dirname,
  "..",
  "docs",
  "style",
  "profiles",
);

// Base limits from docs/style/guide.md: a profile may only tighten them.
const BASE_MAX_WORDS = 30;
const BASE_MAX_BULLETS = 6;
const BASE_MAX_CODE_LINES = 15;

const requiredFields = [
  "id",
  "language",
  "maxWords",
  "maxBullets",
  "maxCodeLines",
  "liveCoding",
  "codeCaption",
] as const;

const limits = [
  ["maxWords", BASE_MAX_WORDS],
  ["maxBullets", BASE_MAX_BULLETS],
  ["maxCodeLines", BASE_MAX_CODE_LINES],
] as const;

function frontmatter(file: string): Record<string, unknown> {
  const text = readFileSync(join(profilesDir, file), "utf8");
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!match) throw new Error(`${file}: no YAML frontmatter`);
  const data: unknown = parse(match[1] ?? "");
  if (typeof data !== "object" || data === null) {
    throw new Error(`${file}: frontmatter is not a mapping`);
  }
  return data as Record<string, unknown>;
}

const files = readdirSync(profilesDir)
  .filter((f) => f.endsWith(".md"))
  .sort();

describe("audience profiles", () => {
  it("finds profiles", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  describe.each(files)("%s", (file) => {
    const data = frontmatter(file);

    it.each(requiredFields)("has field %s", (field) => {
      expect(data[field], `${file}: missing field ${field}`).toBeDefined();
    });

    it.each(limits)("%s does not loosen the base limit", (field, base) => {
      const value = data[field];
      expect(typeof value, `${file}: ${field} must be a number`).toBe("number");
      expect(
        value as number,
        `${file}: ${field} is above the base limit ${base}`,
      ).toBeLessThanOrEqual(base);
    });
  });
});
