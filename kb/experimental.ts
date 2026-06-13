import { defineSection } from "./types.js";

/**
 * Experimental agents & notable trials — specific investigational treatments
 * and what rigorous testing actually showed, reported honestly, including the
 * field's many high-profile disappointments. MS has a long record of promising
 * ideas (neuroprotective and remyelinating agents, repurposed drugs) that
 * looked compelling early but failed or underwhelmed in larger trials. This
 * section catalogs several — opicinumab, high-dose biotin, ibudilast,
 * simvastatin, minocycline — as a corrective to hype.
 *
 * NONE of these is established MS treatment. Educational synthesis — not medical
 * advice.
 */
export const experimental = defineSection({
  id: "experimental",
  title: "Experimental Agents & Notable Trials",
  description:
    "Specific investigational MS treatments and what trials actually showed — reported honestly, including high-profile failures. Covers opicinumab (anti-LINGO-1), high-dose biotin, ibudilast, simvastatin, and minocycline, as a counterweight to hype. None is established treatment.",
  entries: [
    {
      id: "exp-reading-trials",
      title: "How to read MS trial results",
      summary:
        "MS has seen many 'breakthroughs' that did not pan out. Early or small studies, surrogate measures (like MRI or lab markers), and press releases often look encouraging but fail to translate into proven clinical benefit. Randomized controlled trials with hard outcomes are the standard, and negative results matter.",
      detail:
        "Before cataloguing specific agents, it helps to understand why so many MS experiments disappoint. The disease is variable and slow, so short or small studies can show apparent effects that vanish in larger, longer ones; surrogate endpoints (MRI lesion counts, brain-atrophy rates, biomarker or conduction measures) can move without a matching improvement in how people actually function; and the strong placebo response and natural fluctuation of MS can mislead. A compelling biological rationale — even a Nobel-worthy one — does not guarantee clinical success, as the history below shows. The gold standard is the randomized, double-blind, placebo-controlled trial measuring outcomes that matter (relapses, confirmed disability progression), ideally replicated. Negative trials are not failures of science but essential findings that prevent people from taking ineffective or harmful treatments, and reputable groups publish them. The practical takeaways for anyone evaluating an experimental MS therapy: prefer high-quality randomized evidence over anecdotes and press releases; ask whether a result is a surrogate marker or a real clinical benefit; be wary of anything sold as a 'cure'; and discuss options with one's own neurologist. The entries that follow apply this lens to several of the most-discussed experimental agents.",
      sources: [
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
        {
          label: "Multiple Sclerosis (NCCIH)",
          url: "https://www.nccih.nih.gov/health/multiple-sclerosis",
          publisher: "NIH / National Center for Complementary and Integrative Health",
        },
      ],
      tags: ["experimental", "evidence", "clinical-trials", "skepticism"],
    },
    {
      id: "exp-opicinumab",
      title: "Opicinumab (anti-LINGO-1) — a remyelination hope that missed",
      summary:
        "Opicinumab is an antibody designed to promote remyelination by blocking LINGO-1, a brake on myelin repair. Despite an exciting rationale and some early biological signals, it failed to meet its primary clinical endpoints in controlled trials and was not advanced — a cautionary tale for remyelination.",
      detail:
        "Opicinumab (formerly BIIB033, anti-LINGO-1) embodied both the promise and the difficulty of remyelination therapy. LINGO-1 is a protein that inhibits the maturation of myelin-making oligodendrocytes; blocking it, in animal models, promoted remyelination, making opicinumab a flagship neuroreparative candidate. Early human studies offered tantalizing hints — for example, the RENEW study in acute optic neuritis suggested improved recovery of visual-pathway conduction. But the larger, controlled SYNERGY phase 2 trial in relapsing MS missed its primary endpoint (a composite measure of physical, cognitive, and disability improvement), showing at best a complex and inconsistent dose-response rather than a clear benefit. A subsequent study (AFFINITY) likewise did not deliver a convincing result, and the program was not advanced to approval. Opicinumab thus stands as a key example of the broader pattern: a strong biological rationale and encouraging surrogate signals did not translate into reliable clinical benefit. Its story tempers expectations for remyelination drugs and underscores why clemastine's modest but real proof-of-concept (see Research Frontiers) is treated cautiously. No anti-LINGO-1 therapy is approved for MS.",
      sources: [
        {
          label: "Opicinumab (anti-LINGO-1)",
          url: "https://mstrust.org.uk/a-z/opicinumab-anti-lingo-1-biib033",
          publisher: "MS Trust (UK)",
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      evidence: "failed",
      tags: ["experimental", "opicinumab", "anti-lingo-1", "remyelination", "negative-trial"],
    },
    {
      id: "exp-high-dose-biotin",
      title: "High-dose biotin (MD1003) — promising pilot, negative phase 3",
      summary:
        "High-dose biotin generated excitement after a small study suggested it might improve disability in progressive MS. But the larger, rigorous SPI2 phase 3 trial found no benefit over placebo — and biotin can distort common lab tests. It is not an effective MS treatment.",
      detail:
        "Biotin (vitamin B7) at pharmacological 'high doses' (MD1003, around 300 mg/day — roughly ten thousand times the nutritional amount) was proposed to support energy metabolism and myelin synthesis in progressive MS. An early small randomized study (MS-SPI) reported that a minority of treated patients showed disability improvement, sparking considerable interest and off-label use. The hypothesis was then tested properly in SPI2, a large, multicenter, double-blind, placebo-controlled phase 3 trial in progressive MS. SPI2 was clearly negative: high-dose biotin did not improve disability or walking compared with placebo, with similar (low) rates of improvement in both groups. Beyond the lack of benefit, high-dose biotin carries a practical hazard: it interferes with many laboratory immunoassays that use biotin in their chemistry, producing falsely high or low results for thyroid, cardiac, hormone, and other tests — which can lead to dangerous misdiagnoses if clinicians are unaware. The biotin story is a textbook example of a promising pilot result that did not survive rigorous testing, and it is no longer recommended as an MS therapy. People taking biotin supplements for any reason should tell their clinicians because of the lab-test interference.",
      sources: [
        {
          label:
            "Safety and efficacy of MD1003 (high-dose biotin) in patients with progressive multiple sclerosis (SPI2)",
          url: "https://pubmed.ncbi.nlm.nih.gov/33222767/",
          publisher: "PubMed / NIH (The Lancet Neurology, Cree et al.)",
          year: 2020,
        },
        {
          label: "Multiple Sclerosis (NCCIH)",
          url: "https://www.nccih.nih.gov/health/multiple-sclerosis",
          publisher: "NIH / National Center for Complementary and Integrative Health",
        },
      ],
      evidence: "failed",
      caution:
        "High-dose biotin interferes with many lab tests (thyroid, cardiac, hormones), risking misdiagnosis. Tell your clinician if you take biotin.",
      tags: ["experimental", "biotin", "md1003", "negative-trial", "lab-interference"],
    },
    {
      id: "exp-ibudilast",
      title: "Ibudilast — phase 2 signal in progressive MS, awaiting confirmation",
      summary:
        "Ibudilast, an anti-inflammatory drug used for other conditions in Japan, slowed the rate of brain shrinkage by about half versus placebo in a phase 2 progressive-MS trial (SPRINT-MS). The result is encouraging but on a surrogate marker; larger trials are needed before it could become a treatment.",
      detail:
        "Ibudilast is an oral anti-inflammatory and neuroprotective agent (a phosphodiesterase inhibitor, marketed for asthma and post-stroke dizziness in Japan) that was repurposed and tested in progressive MS. In the NIH-supported SPRINT-MS phase 2 trial, ibudilast slowed the rate of brain atrophy (a measure of neurodegeneration) on MRI by roughly 48% compared with placebo over about two years in people with primary or secondary progressive MS — a notable signal in a disease stage that has been very hard to treat. The catch is the nature of the evidence: brain atrophy is a surrogate marker, not a direct measure of how people function, and a slowed atrophy rate in a phase 2 study does not by itself prove that disability is prevented. Ibudilast also caused more gastrointestinal side effects, headache, and depression than placebo. The result is genuinely promising and motivates larger, longer phase 3 trials with clinical-disability endpoints to confirm whether the brain-atrophy benefit translates into meaningful patient benefit. As of 2026, ibudilast is not an approved MS therapy and remains investigational — a hopeful but unconfirmed candidate for the progressive disease.",
      sources: [
        {
          label: "Phase 2 Trial of Ibudilast in Progressive Multiple Sclerosis (SPRINT-MS)",
          url: "https://www.nejm.org/doi/full/10.1056/NEJMoa1803583",
          publisher: "New England Journal of Medicine (Fox et al.)",
          year: 2018,
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      evidence: "investigational",
      tags: ["experimental", "ibudilast", "sprint-ms", "progressive-ms", "brain-atrophy"],
    },
    {
      id: "exp-simvastatin",
      title: "Simvastatin — a repurposed statin for progressive MS",
      summary:
        "Simvastatin, a cheap cholesterol-lowering drug, slowed brain shrinkage in a phase 2 trial (MS-STAT) in secondary progressive MS, raising hopes for an inexpensive neuroprotective treatment. A definitive phase 3 trial (MS-STAT2) was needed to confirm whether it actually slows disability.",
      detail:
        "Statins, widely used for cholesterol, have anti-inflammatory and possibly neuroprotective properties, prompting interest in repurposing them for MS — attractive because they are inexpensive, oral, and very familiar. In the MS-STAT phase 2 trial, high-dose simvastatin slowed the rate of brain atrophy by about 43% over two years versus placebo in people with secondary progressive MS, with a hint of better disability scores — an encouraging signal for a stage of MS with few options. As with ibudilast, the main endpoint was a surrogate (brain atrophy), so the finding needed confirmation that it prevents real disability before simvastatin could be recommended. That confirmation was the purpose of the larger MS-STAT2 phase 3 trial in secondary progressive MS; until such definitive results are established and reviewed, simvastatin is not an approved or proven MS treatment, and people should not take high-dose statins for MS outside a trial or medical supervision. The simvastatin program illustrates the appeal and the rigor of drug repurposing: a safe, cheap, available drug with a promising phase 2 signal still must clear a properly powered phase 3 test before changing practice.",
      sources: [
        {
          label:
            "Effect of high-dose simvastatin on brain atrophy and disability in secondary progressive MS (MS-STAT)",
          url: "https://pubmed.ncbi.nlm.nih.gov/24655729/",
          publisher: "PubMed / NIH (The Lancet, Chataway et al.)",
          year: 2014,
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      evidence: "investigational",
      tags: ["experimental", "simvastatin", "statin", "repurposing", "progressive-ms"],
    },
    {
      id: "exp-minocycline-cis",
      title: "Minocycline — a cheap antibiotic tested at the earliest stage",
      summary:
        "The common antibiotic minocycline reduced the short-term risk of conversion from a first demyelinating event (CIS) to MS in a randomized trial — an appealing, inexpensive option. But the benefit was not sustained at two years, tempering enthusiasm.",
      detail:
        "Minocycline is an inexpensive, widely available antibiotic with anti-inflammatory and immunomodulatory properties beyond its antibacterial action, which made it a candidate for early MS intervention. In a Canadian randomized, placebo-controlled trial, people with a clinically isolated syndrome (a first demyelinating event) who took minocycline had a significantly lower risk of converting to clinically definite MS at six months than those on placebo — a striking result for such a cheap, oral drug, and MRI outcomes at six months also favored minocycline. However, the advantage was not statistically significant by 24 months, suggesting the drug may delay rather than durably prevent progression to MS, or that its early effect wanes. Side effects included rash, dizziness, and dental staining. Because the benefit was not sustained and the trial was relatively small, minocycline has not become a standard MS treatment, though its low cost and the partial signal keep interest alive and it is sometimes considered or studied further. The minocycline story is a more nuanced 'partial positive': a real early effect that did not hold up long-term, illustrating why durable endpoints matter.",
      sources: [
        {
          label: "Trial of Minocycline in a Clinically Isolated Syndrome of Multiple Sclerosis",
          url: "https://pubmed.ncbi.nlm.nih.gov/28564557/",
          publisher: "PubMed / NIH (New England Journal of Medicine, Metz et al.)",
          year: 2017,
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      evidence: "mixed",
      tags: ["experimental", "minocycline", "cis", "repurposing", "early-ms"],
    },
  ],
});
