/**
 * Shared types for the multiple sclerosis (MS) knowledge base.
 *
 * Every piece of general knowledge in `kb/` is a typed `KbEntry`. Entries are
 * grouped into `KbSection`s. The validator (`scripts/validate.mts`) relies on
 * these shapes: every entry must have a unique `id`, non-empty required text
 * fields, and at least one `source` with a real URL.
 *
 * This is EDUCATIONAL reference material, not individualized medical advice.
 */

/** A citation to a reputable, externally verifiable source. */
export interface Source {
  /** Human-readable label / title, e.g. "Longitudinal analysis reveals high prevalence of Epstein-Barr virus associated with multiple sclerosis". */
  label: string;
  /** Real, resolvable URL to the source page. */
  url: string;
  /**
   * Organization / publisher / journal, used for at-a-glance provenance.
   * Helps the reader weigh how authoritative a claim is.
   */
  publisher: string;
  /**
   * Publication year, where applicable. Omitted for living/undated pages
   * (e.g. a foundation overview page that is continually updated).
   */
  year?: number;
}

/**
 * Evidence strength label. Used throughout, and especially important for the
 * therapies, experimental, and complementary-medicine sections where being
 * honest about how strong the evidence is matters as much as the facts.
 */
export type EvidenceLevel =
  | "established" // broadly accepted; in major guidelines / standard care
  | "supported" // good controlled evidence; commonly recommended
  | "mixed" // studied but inconsistent / context-dependent
  | "emerging" // early but encouraging; not yet established
  | "preliminary" // small / pilot / single-study; needs confirmation
  | "investigational" // in trials; NOT an approved or established treatment
  | "failed" // tested in a rigorous trial and did NOT work (or was halted)
  | "no-convincing-evidence" // claims exist but good evidence does not support them
  | "historical"; // important past work, no longer the live approach

/** A single, self-contained unit of knowledge. */
export interface KbEntry {
  /** Unique, stable, kebab-case id (unique across the WHOLE kb). */
  id: string;
  /** Short title. */
  title: string;
  /** One- or two-sentence plain-language takeaway. */
  summary: string;
  /** Fuller explanation. Layperson-accessible; clinically careful. */
  detail: string;
  /** At least one reputable source. */
  sources: Source[];
  /** Optional free-text tags for grouping / search. */
  tags?: string[];
  /** Optional evidence label (most relevant for therapies & research). */
  evidence?: EvidenceLevel;
  /**
   * Optional caution surfaced to the reader, e.g. "educational only — dosing
   * decisions belong with the care team".
   */
  caution?: string;
}

/** A themed group of entries. */
export interface KbSection {
  /** Unique, stable, kebab-case id. */
  id: string;
  /** Section title. */
  title: string;
  /** What this section covers, in one or two sentences. */
  description: string;
  /** The entries in this section. */
  entries: KbEntry[];
}

/** Convenience helper so section modules read cleanly and stay type-checked. */
export function defineSection(section: KbSection): KbSection {
  return section;
}
