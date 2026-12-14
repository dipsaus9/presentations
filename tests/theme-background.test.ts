import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(
  join(
    import.meta.dirname,
    "..",
    "packages",
    "slidev-theme",
    "styles",
    "index.css",
  ),
  "utf8",
);

function block(selector: RegExp): string {
  const match = new RegExp(`${selector.source}\\s*\\{([^}]*)\\}`).exec(css);
  if (!match) throw new Error(`no rule for ${selector.source}`);
  return match[1] ?? "";
}

describe("the theme's background", () => {
  it("fills the whole slide in every layout, however short the content", () => {
    const rule = block(/\n\.slidev-layout/);
    expect(rule).toMatch(/height:\s*100%/);
    expect(rule).toMatch(/box-sizing:\s*border-box/);
    expect(rule).toMatch(/background:\s*var\(--color-bg\)/);
  });

  it("also fills the area around the slide, in every mode", () => {
    expect(block(/:root/)).toMatch(
      /--slidev-slide-container-background:\s*var\(--color-bg\)/,
    );
  });

  it("shows behind a transition, not Slidev's white or #121212", () => {
    expect(block(/#app \.slidev-slide-content/)).toMatch(
      /background:\s*var\(--color-bg\)/,
    );
  });
});
