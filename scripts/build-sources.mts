/**
 * build-sources.mts — generate the consolidated bibliography (SOURCES.md).
 *
 * Aggregates EVERY source referenced anywhere in the knowledge base,
 * de-duplicated by URL and grouped by section. Each unique source is listed
 * once, under the FIRST section (in reading order) that references it, with its
 * title, publisher/journal, year (if known), and URL.
 *
 * SOURCES.md is a committed artifact. After editing any kb module, regenerate
 * it (`npm run build:sources`); `npm run validate` will fail if SOURCES.md is
 * out of sync with the KB, so nothing can be silently dropped.
 *
 * Run with:  npm run build:sources   (i.e. tsx scripts/build-sources.mts)
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { sections } from "../kb/index.js";
import type { Source } from "../kb/types.js";

interface BibEntry extends Source {
  sectionId: string;
  sectionTitle: string;
}

// De-duplicate by URL, recording the first section that references each source.
const byUrl = new Map<string, BibEntry>();
for (const section of sections) {
  for (const entry of section.entries) {
    for (const src of entry.sources) {
      if (!byUrl.has(src.url)) {
        byUrl.set(src.url, {
          ...src,
          sectionId: section.id,
          sectionTitle: section.title,
        });
      }
    }
  }
}

const all = [...byUrl.values()];

// Group by section, preserving the reading order of `sections`.
const grouped = sections
  .map((section) => ({
    section,
    items: all
      .filter((s) => s.sectionId === section.id)
      // Stable, readable ordering within a section: by publisher then title.
      .sort(
        (a, b) =>
          a.publisher.localeCompare(b.publisher) ||
          a.label.localeCompare(b.label),
      ),
  }))
  .filter((g) => g.items.length > 0);

function escapeMd(text: string): string {
  // Keep it simple: neutralize the few characters that would break list/link
  // rendering. URLs are emitted bare (inside <>) so they don't need escaping.
  return text.replace(/([|])/g, "\\$1");
}

const lines: string[] = [];
lines.push("# Consolidated Bibliography");
lines.push("");
lines.push(
  "> **Auto-generated — do not edit by hand.** Regenerate with `npm run build:sources`.",
);
lines.push(
  "> `npm run validate` checks that this file stays in sync with every `sources[]` entry in the knowledge base, so no citation is ever silently dropped.",
);
lines.push("");
lines.push(
  "This is the complete, de-duplicated list of every source referenced anywhere in `kb/`. Each unique source appears once, under the first section that cites it. It is an educational reference list; see the repository README for the medical disclaimer. URLs reflect each publisher's site when this was compiled and may change over time.",
);
lines.push("");
lines.push(`**Total unique sources:** ${all.length}`);
lines.push("");

// Per-section count summary.
lines.push("## Sources per section");
lines.push("");
for (const g of grouped) {
  lines.push(`- **${escapeMd(g.section.title)}** — ${g.items.length}`);
}
lines.push("");

// The grouped bibliography.
for (const g of grouped) {
  lines.push(`## ${escapeMd(g.section.title)}`);
  lines.push("");
  for (const s of g.items) {
    const year = s.year ? ` (${s.year})` : " (n.d.)";
    lines.push(
      `- **${escapeMd(s.label)}** — ${escapeMd(s.publisher)}${year}. <${s.url}>`,
    );
  }
  lines.push("");
}

const outPath = fileURLToPath(new URL("../SOURCES.md", import.meta.url));
writeFileSync(outPath, lines.join("\n"), "utf8");

console.log(
  `Wrote SOURCES.md — ${all.length} unique sources across ${grouped.length} sections.`,
);
for (const g of grouped) {
  console.log(`  ${g.section.id.padEnd(22)} ${String(g.items.length).padStart(3)}`);
}
