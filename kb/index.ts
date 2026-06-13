/**
 * Multiple sclerosis (MS) knowledge base — aggregated entry point.
 *
 * Import `sections` (or `allEntries`) anywhere you need the general,
 * well-sourced knowledge. The validator and any future tooling read from here.
 *
 * EDUCATIONAL SYNTHESIS — not medical advice. See README.md.
 */
import type { KbSection, KbEntry } from "./types.js";

import { overview } from "./overview.js";
import { cause } from "./cause.js";
import { diseaseCourses } from "./disease-courses.js";
import { diagnosis } from "./diagnosis.js";
import { symptoms } from "./symptoms.js";
import { medications } from "./medications.js";
import { therapies } from "./therapies.js";
import { caregiving } from "./caregiving.js";
import { patientCare } from "./patient-care.js";
import { researchFrontiers } from "./research-frontiers.js";
import { experimental } from "./experimental.js";
import { alternativeMedicine } from "./alternative-medicine.js";

/** All knowledge-base sections, in a sensible reading order. */
export const sections: KbSection[] = [
  overview,
  cause,
  diseaseCourses,
  diagnosis,
  symptoms,
  medications,
  therapies,
  caregiving,
  patientCare,
  researchFrontiers,
  experimental,
  alternativeMedicine,
];

/** Every entry across all sections, flattened. */
export const allEntries: KbEntry[] = sections.flatMap((s) => s.entries);

/** Look up a section by id. */
export function getSection(id: string): KbSection | undefined {
  return sections.find((s) => s.id === id);
}

/** Look up a single entry by id, across all sections. */
export function getEntry(id: string): KbEntry | undefined {
  return allEntries.find((e) => e.id === id);
}

export type { KbSection, KbEntry, Source } from "./types.js";
