# Multiple Sclerosis Knowledge Base

A caring, well-sourced **multiple sclerosis (MS) reference**. It pulls together
general, reputable medical knowledge into a clean, structured, typed knowledge
base, and provides a separate **private** space for an individual's own notes
that never leaves this machine.

> **📖 This is a public, educational reference.** Everything in this repository is
> general, synthesized MS information drawn from reputable public sources — there
> is **no personal or patient-specific data here**. Any individual's health
> information is kept strictly private and **out of this repository** (see
> [Two clearly separated layers](#two-clearly-separated-layers)). This material is
> educational only and is **not medical advice**.

> ## ⚠️ Important disclaimer — please read
>
> This project is an **educational synthesis** of publicly available information
> from reputable sources. **It is not medical advice**, not a diagnosis, and
> **not a substitute for a care team** (neurologist/MS specialist, MS nurse,
> physical/occupational/speech therapists, continence and rehabilitation
> specialists, psychologist, and others who know the person's situation).
>
> - Do not start, stop, or change any medication or intervention based on
>   anything here — those decisions belong with the prescriber and care team.
>   Many MS disease-modifying therapies carry significant risks (e.g. PML with
>   natalizumab; secondary autoimmunity with alemtuzumab) and require monitoring.
> - Where evidence is mixed or emerging, the entries say so. The "Research
>   Frontiers" and "Experimental" sections are **investigational**, not
>   established care, and MS has a long record of trial failures.
> - Complementary approaches are **evidence-graded**, not endorsed. Be **very**
>   skeptical of any product or clinic claiming to cure or reverse MS, and avoid
>   unregulated "stem-cell clinics" and discredited procedures (e.g. CCSVI
>   "liberation").
> - **Depression is common in MS and suicide risk is elevated.** If you or
>   someone you support is in crisis, seek help immediately — in the US, call or
>   text **988** (Suicide & Crisis Lifeline). **In an emergency, contact local
>   emergency services.**

---

## Why this exists

MS touches vision, movement, sensation, balance, bladder and bowel, fatigue,
cognition, mood, work, and independence — over a course that is often
unpredictable and can last decades. Good information — organized, accurate, and
cited — makes it easier to understand what's happening, ask better questions at
appointments, weigh genuinely hard decisions (which disease-modifying therapy,
when to treat, pregnancy and family planning, managing progression) honestly,
and live well. This repo keeps that general knowledge in one trustworthy place,
and keeps any personal details **private and local**.

## Structure

```
ms-kb/
├── kb/                      General, well-sourced knowledge (typed TS modules)
│   ├── types.ts             Shared interfaces (KbEntry, KbSection, Source)
│   ├── index.ts             Aggregates all sections; helper lookups
│   ├── overview.ts          Overview & pathophysiology (what MS is, myelin/axon damage, courses, who it affects)
│   ├── cause.ts             CAUSE: autoimmune demyelination, T/B-cell mechanism, EBV, vitamin D, smoking, obesity, genetics (HLA-DRB1*15:01), latitude, sex
│   ├── disease-courses.ts   COURSES: CIS, RIS, RRMS, SPMS, PPMS, activity/progression modifiers, relapse vs progression, PIRA, smouldering MS
│   ├── diagnosis.ts         DIAGNOSIS: McDonald criteria, MRI, lumbar puncture/oligoclonal bands, evoked potentials, misdiagnosis, mimics (NMOSD, MOGAD)
│   ├── symptoms.ts          SYMPTOMS: fatigue, vision/optic neuritis, sensory/Lhermitte's, weakness/spasticity, gait/balance, bladder/bowel/sexual, pain, cognition, mood, heat/Uhthoff's, relapse vs pseudo-relapse
│   ├── medications.ts       TREATMENT: relapse care (steroids, PLEX) + DMTs by class/efficacy (injectables, orals, monoclonals incl. natalizumab/PML & anti-CD20; ocrelizumab for PPMS), early-vs-escalation, symptomatic meds, dalfampridine
│   ├── therapies.ts         THERAPY: multidisciplinary team, PT, exercise (evidence-based), OT/energy conservation, fatigue management, cognitive rehab, speech/swallowing, heat management, mental health
│   ├── caregiving.ts        Care-partner role, invisible symptoms, relationships/intimacy, children/young carers, practical/financial/work support, communication, advanced MS, caregiver wellbeing
│   ├── patient-care.ts      PATIENT CARE: coping with uncertainty, self-management, wellness/comorbidity, pregnancy & DMTs, bladder/bowel self-care, mobility aids/falls, work/disability, palliative care, verified orgs
│   ├── research-frontiers.ts Investigational directions: treating progression/smouldering, BTK inhibitors (tolebrutinib), remyelination (clemastine), EBV-targeted (vaccine/antiviral), aHSCT, regenerative/stem cells (+caution), biomarkers (NfL)
│   ├── experimental.ts      Investigational agents with honest outcomes — incl. failures (opicinumab, high-dose biotin) and unconfirmed signals (ibudilast, simvastatin, minocycline)
│   └── alternative-medicine.ts Complementary/integrative approaches, evidence-graded with safety warnings
│
├── patient/                 🔒 PRIVATE personal layer (git-ignored)
│   └── TEMPLATE.md          The only committed file here — empty templates to copy
│
├── scripts/
│   ├── validate.mts         Integrity checks, counts, + bibliography-coverage check
│   └── build-sources.mts    Generates SOURCES.md from the KB
│
├── updates/                 Optional periodic research digests (see updates/README.md)
├── SOURCES.md               Consolidated bibliography (auto-generated; every source, deduped)
├── README.md
├── package.json
├── tsconfig.json
└── .gitignore
```

### Two clearly separated layers

1. **`kb/` — general knowledge.** Reputable, cited, educational. Every entry is a
   typed `KbEntry` with an `id`, `title`, `summary`, `detail`, and one or more
   `sources` (each with a real URL and publisher). Organized into themed sections.

2. **`patient/` — private personal layer.** Where an individual's own information
   would live: current medications and DMT details, a symptom/relapse log across
   the many domains MS affects, questions for the next appointment, care-team
   contacts, private notes, and advance-care-planning wishes. This folder is
   **git-ignored** (except the blank `TEMPLATE.md`) and is **never committed or
   pushed**.

## Coverage: four pillars

The knowledge base is built to be comprehensive across four pillars:

- **CAUSE** — `overview.ts` + `cause.ts` + `disease-courses.ts`: the immune
  attack on myelin (T cells and the central B-cell role) and underlying axonal
  damage; the evidence-based risk factors (the landmark Epstein–Barr virus link,
  low vitamin D, smoking, adolescent obesity, genetics including HLA-DRB1*15:01,
  the latitude gradient, female predominance); and the disease courses, including
  the modern PIRA and "smouldering MS" concepts.
- **TREATMENT** — `medications.ts` + `experimental.ts`: relapse management
  (steroids, plasma exchange) and the disease-modifying therapies organized by
  class and efficacy — injectables, orals (fumarates, S1P modulators,
  teriflunomide, cladribine), and high-efficacy monoclonals (natalizumab and its
  PML/JCV risk, the anti-CD20s, alemtuzumab), ocrelizumab for PPMS, the
  early-highly-effective vs. escalation debate, symptomatic drugs, plus
  investigational agents with their real (often negative) trial outcomes.
- **THERAPY** — `therapies.ts` + `alternative-medicine.ts`: the multidisciplinary
  team, physical therapy and the now-strong evidence for exercise, occupational
  therapy and energy conservation, fatigue management, cognitive rehabilitation,
  speech and swallowing therapy, heat management, psychological care, and
  evidence-graded complementary medicine.
- **PATIENT CARE** — `patient-care.ts` + `caregiving.ts` + the symptom/diagnosis
  sections: living with a relapsing, uncertain disease; self-management; wellness
  and comorbidity care; pregnancy and family planning (MS often improves in
  pregnancy); bladder/bowel care; mobility aids and falls; work and disability;
  palliative care in advanced MS; caregiver support; and verified organizations.

## Sources leaned on

Entries cite reputable, externally verifiable sources. For general knowledge:

- **National Multiple Sclerosis Society** — nationalmssociety.org (MS Helpline
  1-800-344-4867); **Multiple Sclerosis Association of America (MSAA)** —
  1-800-532-7667; **MS Society** (UK) — mssociety.org.uk; **MS Trust** (UK) —
  mstrust.org.uk; **MS International Federation** — msif.org
- **NIH / NINDS** (National Institute of Neurological Disorders and Stroke);
  **NCCIH**; **MedlinePlus / MedlinePlus Genetics**
- **Mayo Clinic** — mayoclinic.org; **Cleveland Clinic**; **NHS** (UK)

For the treatment, experimental, and complementary-medicine sections, entries
lean on **primary literature** — peer-reviewed journals (NEJM, The Lancet /
Lancet Neurology, Neurology, JAMA / JAMA Neurology, Science) — and regulatory
information, plus the patient-organization summaries above. Landmark studies are
cited directly (e.g. **Bjornevik 2022** on EBV in *Science*; the **2017 McDonald
criteria**; **Lublin 2014** phenotype definitions; **OPERA** and **ORATORIO** for
ocrelizumab; **EXPAND** for siponimod; **Kappos 2020** on PIRA; the **HERCULES**
tolebrutinib trial), and results are reported honestly — including the field's
many high-profile **failures** (**SYNERGY** opicinumab, **SPI2** high-dose
biotin, the **EVOLUTION** evobrutinib trials) and unconfirmed signals
(**SPRINT-MS** ibudilast, **MS-STAT** simvastatin) — and complementary approaches
are **evidence-graded** rather than oversold, with explicit warnings about
predatory "stem-cell clinics," CCSVI "liberation," and "cures."

The complete, de-duplicated list of every source is in [SOURCES.md](SOURCES.md),
generated from the KB and kept in sync by the validator. Statistics and citations
are not invented; where the evidence is uncertain or emerging, the text says so.
Source URLs may change over time — if a link breaks, search the publisher's site
for the entry title.

## Getting started

```bash
npm install        # install dev dependencies (tsx, typescript)
```

## How to validate the knowledge base

The validator loads every module and checks that:

- every section and entry has its required fields,
- entry ids are **unique** across the whole KB,
- every entry has **at least one source with a valid URL**,
- the consolidated **bibliography (SOURCES.md) is in sync** — every KB source URL
  appears in it, and it lists no stale URLs,

then prints per-section and total counts (entries, source references, and unique
sources).

```bash
npm run validate       # runs scripts/validate.mts via tsx
npm run build:sources  # regenerate SOURCES.md after editing kb modules
npm run typecheck      # tsc --noEmit — type-check everything
```

If you edit the KB, run `npm run build:sources` so SOURCES.md stays current;
`npm run validate` will fail otherwise. All three should pass cleanly before
committing changes.

## Contributing notes (for future edits)

- Keep medical content **accurate and cited**. Add a real source URL to every
  entry. Don't fabricate statistics or citations.
- Frame everything as **educational**, not individualized advice.
- Be **honest about evidence** — grade it, and report negative/failed trials.
- Give each entry a unique, stable, kebab-case `id`.
- **Never** put real personal or medical details into `kb/` or into
  `patient/TEMPLATE.md`. Personal notes go only in git-ignored files under
  `patient/`.
