import { defineSection } from "./types.js";

/**
 * Research frontiers — the investigational directions that could change MS care,
 * each labeled honestly as to whether it is established, emerging, or still
 * hopeful. Covers the central unmet need of treating progression/smouldering
 * MS; BTK inhibitors; remyelination strategies; EBV-targeted prevention and
 * therapy (vaccines, antivirals, EBV-directed cell therapy); autologous stem
 * cell transplantation (aHSCT); regenerative/stem-cell approaches (with a strong
 * caution about predatory clinics); and biomarkers and advanced imaging.
 *
 * NONE of these is a substitute for established care, and several promising
 * ideas have failed in rigorous trials. Educational synthesis — not medical
 * advice.
 */
export const researchFrontiers = defineSection({
  id: "research-frontiers",
  title: "Research Frontiers",
  description:
    "Investigational directions in MS, labeled by how strong the evidence is: treating progression and smouldering MS, BTK inhibitors, remyelination, EBV-targeted prevention and therapy, autologous stem cell transplantation, regenerative approaches (with warnings about predatory clinics), and biomarkers/advanced imaging. None replaces established care.",
  entries: [
    {
      id: "rf-treating-progression",
      title: "The central challenge: treating progression and smouldering MS",
      summary:
        "Today's drugs excel at stopping relapses but do much less for the slow, smouldering neurodegeneration that drives long-term disability (PIRA). Bridging that gap — protecting nerves, calming CNS-resident inflammation, and repairing myelin — is the organizing goal of much current MS research.",
      detail:
        "The biggest unmet need in MS defines its research agenda. Existing disease-modifying therapies are highly effective against the relapsing, inflammatory component — relapses and new MRI lesions — but far less effective against the gradual progression that accumulates independently of relapses (PIRA) and dominates secondary and primary progressive MS. This progression is thought to be driven by 'smouldering' biology compartmentalized within the CNS: chronic active lesions with a rim of activated microglia, meningeal immune-cell aggregates, diffuse microglial activation, and ongoing neuro-axonal loss, much of it behind a relatively intact blood–brain barrier where peripherally-acting drugs reach poorly. The research response runs along several fronts that recur in the entries below: developing brain-penetrant drugs that act on CNS-resident inflammation (such as BTK inhibitors targeting microglia and B cells); neuroprotection to keep injured axons alive; remyelination to restore lost insulation; addressing root causes (EBV); and better tools — biomarkers and advanced imaging — to detect and measure smouldering activity so trials can test these ideas efficiently. Progress here would transform MS from a disease whose relapses we control into one whose long-term course we can truly halt.",
      sources: [
        {
          label: "Tolebrutinib in Nonrelapsing Secondary Progressive Multiple Sclerosis (HERCULES)",
          url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2415988",
          publisher: "New England Journal of Medicine",
          year: 2025,
        },
        {
          label:
            "Contribution of Relapse-Independent Progression vs Relapse-Associated Worsening to Overall Confirmed Disability Accumulation",
          url: "https://jamanetwork.com/journals/jamaneurology/fullarticle/2766801",
          publisher: "JAMA Neurology (Kappos et al.)",
          year: 2020,
        },
      ],
      evidence: "emerging",
      tags: ["research", "progression", "smouldering", "neuroprotection", "unmet-need"],
    },
    {
      id: "rf-btk-inhibitors",
      title: "BTK inhibitors",
      summary:
        "Bruton's tyrosine kinase (BTK) inhibitors are oral, brain-penetrant drugs that target B cells and microglia inside the CNS — aiming at the smouldering biology behind progression. In 2025, the tolebrutinib HERCULES trial became the first to slow disability in non-relapsing secondary progressive MS; the class is still investigational and being evaluated.",
      detail:
        "BTK inhibitors are among the most closely watched experimental MS drugs because they target a different problem than existing therapies. BTK is an enzyme important in both B lymphocytes and the CNS's resident immune cells (microglia and macrophages). Several BTK inhibitors are small molecules designed to cross the blood–brain barrier, so — unlike antibody therapies — they could act on the compartmentalized, smouldering inflammation thought to drive progression. The pivotal milestone came in 2025, when the phase 3 HERCULES trial reported that tolebrutinib slowed 6-month confirmed disability progression versus placebo in non-relapsing secondary progressive MS, a population with no approved treatments — the first positive trial of its kind, though with a signal of liver-enzyme elevations requiring monitoring. The class's story is mixed and still unfolding: results across different BTK inhibitors (tolebrutinib, evobrutinib, fenebrutinib, remibrutinib) and trial settings have varied, with some relapsing-MS trials disappointing and liver safety a recurring concern. As of 2026, BTK inhibitors remain investigational pending full regulatory review and more data, but they represent the most concrete recent progress toward treating the progressive component of MS.",
      sources: [
        {
          label: "Tolebrutinib in Nonrelapsing Secondary Progressive Multiple Sclerosis (HERCULES)",
          url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2415988",
          publisher: "New England Journal of Medicine",
          year: 2025,
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      evidence: "investigational",
      tags: ["research", "btk-inhibitor", "tolebrutinib", "progression", "microglia"],
    },
    {
      id: "rf-remyelination",
      title: "Remyelination strategies",
      summary:
        "Rather than only suppressing inflammation, remyelination therapies aim to repair damaged myelin by coaxing the brain's own oligodendrocyte precursor cells to mature. The repurposed antihistamine clemastine showed the first proof-of-concept in a controlled trial, but no remyelinating drug is yet approved.",
      detail:
        "A distinct research direction seeks not to stop the immune attack but to repair its damage by promoting remyelination — encouraging the CNS's resident oligodendrocyte precursor cells to mature and re-insulate stripped axons, which could restore function and protect vulnerable nerves. The landmark proof-of-concept was the ReBUILD trial, in which clemastine fumarate — an old over-the-counter antihistamine found to promote oligodendrocyte differentiation — produced a small but statistically significant improvement in visual-pathway conduction (a measure of remyelination) in people with chronic MS optic neuropathy, the first controlled evidence that remyelination can be pharmacologically enhanced in humans. Clemastine's effect was modest and it is not an approved MS treatment; larger and combination studies (for example clemastine with metformin) are underway. Other remyelination approaches have been tried with disappointing or mixed clinical results, notably opicinumab (anti-LINGO-1), which missed its primary endpoints despite an intriguing biological rationale (see the Experimental section). Remyelination remains a hopeful but unproven frontier: the biology is real and measurable, but translating it into durable clinical benefit — and identifying which patients and lesions can be repaired — has proven difficult. No remyelinating therapy is yet established.",
      sources: [
        {
          label:
            "Clemastine fumarate as a remyelinating therapy for multiple sclerosis (ReBUILD)",
          url: "https://pubmed.ncbi.nlm.nih.gov/29029896/",
          publisher: "PubMed / NIH (The Lancet, Green et al.)",
          year: 2017,
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      evidence: "investigational",
      tags: ["research", "remyelination", "clemastine", "repair", "oligodendrocyte"],
    },
    {
      id: "rf-ebv-targeted",
      title: "EBV-targeted prevention and therapy",
      summary:
        "Since Epstein–Barr virus is now seen as a likely necessary trigger for MS, researchers are pursuing EBV vaccines (to prevent MS), antivirals, and EBV-directed cell therapies (to treat it). These are early-stage and unproven for MS, but they raise the tantalizing prospect of prevention.",
      detail:
        "The strengthening evidence that EBV infection is a likely necessary step in causing MS has opened an entirely new line of attack: targeting the virus itself. Several strategies are being explored. Prophylactic EBV vaccines aim to prevent or modify EBV infection in young people and, in theory, could one day reduce MS incidence — Moderna's mRNA EBV vaccine candidate (mRNA-1189) entered human trials, and an EBV vaccine is being studied specifically in early MS, though any preventive benefit for MS would take many years to demonstrate. Antiviral approaches seek to suppress EBV in people who already have MS. EBV-directed cell therapies attempt to clear EBV-infected B cells: for example, ATA188, an off-the-shelf EBV-specific T-cell therapy, was tested in progressive MS, but its phase 2 EMBOLD trial did not meet its primary endpoint, a reminder that a compelling causal rationale does not guarantee clinical success. As of 2026, no EBV-targeted therapy or vaccine is approved or proven for MS; the work is genuinely early. Still, the EBV connection has reframed MS as potentially preventable, making this one of the most consequential — if longest-horizon — frontiers in the field.",
      sources: [
        {
          label:
            "A Study of an Epstein-Barr Virus (EBV) Candidate Vaccine, mRNA-1189 (NCT05164094)",
          url: "https://clinicaltrials.gov/study/NCT05164094",
          publisher: "ClinicalTrials.gov / US National Library of Medicine",
        },
        {
          label:
            "Longitudinal analysis reveals high prevalence of Epstein-Barr virus associated with multiple sclerosis",
          url: "https://www.science.org/doi/10.1126/science.abj8222",
          publisher: "Science (Bjornevik et al.)",
          year: 2022,
        },
      ],
      evidence: "investigational",
      tags: ["research", "ebv", "vaccine", "antiviral", "prevention"],
    },
    {
      id: "rf-ahsct",
      title: "Autologous hematopoietic stem cell transplantation (aHSCT)",
      summary:
        "aHSCT 'reboots' the immune system using chemotherapy followed by the person's own stored blood stem cells. In highly active relapsing MS that fails standard drugs, it can powerfully suppress disease — but it is intensive, carries real risks, and is offered only at specialized centers for selected patients.",
      detail:
        "Autologous hematopoietic stem cell transplantation is the most aggressive established option for severe, treatment-resistant MS, and it is frequently misunderstood. It is not a 'regenerative' therapy that rebuilds the nervous system; rather, it resets the immune system. The person's own blood-forming stem cells are collected and stored, then chemotherapy (with or without other agents) wipes out the misbehaving immune system, after which the stored stem cells are reinfused to regenerate a new immune system that, in many cases, no longer attacks myelin. In carefully selected people — typically younger patients with highly active relapsing-remitting MS and recent inflammatory activity despite disease-modifying therapy — randomized and observational studies have shown aHSCT can dramatically reduce relapses and new lesions and, for some, halt disability progression, with effects that can last years. However, it is intensive and not without danger: risks include serious infections, treatment toxicity, infertility, secondary autoimmune disease, and a small but real risk of death, so it is performed only at experienced specialist centers with rigorous patient selection. It works best against inflammatory (relapsing) disease and is much less useful once MS is primarily progressive. aHSCT is a real, increasingly evidence-supported therapy for a specific group — not an experimental cure-all, and entirely distinct from the unproven 'stem-cell clinic' offerings described next.",
      sources: [
        {
          label:
            "Association of Nonmyeloablative Hematopoietic Stem Cell Transplantation With Neurological Disability in Relapsing-Remitting MS",
          url: "https://jamanetwork.com/journals/jama/fullarticle/2091305",
          publisher: "JAMA (Burt et al.)",
          year: 2015,
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      evidence: "emerging",
      caution:
        "aHSCT carries serious risks (infection, toxicity, infertility, rare death) and is appropriate only for selected patients at specialized centers — not a routine or first-line treatment.",
      tags: ["research", "ahsct", "stem-cell-transplant", "immune-reset", "highly-active"],
    },
    {
      id: "rf-regenerative-stem-cells",
      title: "Regenerative & stem-cell approaches (and predatory clinics)",
      summary:
        "Beyond immune-resetting aHSCT, researchers are studying stem cells (such as mesenchymal stem cells) to repair or protect the nervous system. This is genuinely experimental. Meanwhile, unregulated 'stem-cell clinics' sell unproven, costly, sometimes dangerous treatments — these should be avoided.",
      detail:
        "A separate and earlier-stage line of research asks whether stem cells could repair MS damage or protect the nervous system, rather than only resetting immunity. The most studied are mesenchymal stem cells (MSCs, derived from bone marrow, fat, or other tissues), investigated for possible immunomodulatory and neuroprotective effects; trials (such as international MSC studies) have generally shown reasonable safety but, so far, no clearly established clinical benefit, and results remain preliminary. Other regenerative concepts — neural stem cells, induced pluripotent stem cells, and cell therapies to deliver oligodendrocyte precursors — are largely at the laboratory or very early trial stage. The honest summary is that, apart from aHSCT in its specific niche, stem-cell therapy for MS is experimental and unproven. This matters because a global industry of unregulated 'stem-cell clinics' markets expensive injections directly to people with MS, exploiting hope with claims of repair or cure that are not supported by evidence; these treatments are not rigorously tested, can cost large sums, are usually not covered by insurance, and have caused serious harm (including infections, tumors, and worse) in documented cases. Major MS organizations and regulators warn strongly against them. People interested in stem cells should look only to legitimate, registered clinical trials, and be deeply skeptical of any clinic selling a 'cure'.",
      sources: [
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
        {
          label: "Multiple Sclerosis (MS): Symptoms & Treatment",
          url: "https://my.clevelandclinic.org/health/diseases/17248-multiple-sclerosis",
          publisher: "Cleveland Clinic",
        },
      ],
      evidence: "investigational",
      caution:
        "Avoid unregulated 'stem-cell clinics' selling unproven MS treatments — they are costly, not evidence-based, and have caused serious harm. Consider only legitimate registered clinical trials.",
      tags: ["research", "stem-cells", "mesenchymal", "regenerative", "predatory-clinics"],
    },
    {
      id: "rf-biomarkers-imaging",
      title: "Biomarkers and advanced imaging",
      summary:
        "New tools aim to measure MS activity and nerve damage more sensitively than today's methods. A blood test for neurofilament light chain (NfL) reflects ongoing nerve injury, and advanced MRI markers (the central vein sign, paramagnetic rim lesions) and eye scans (OCT) are improving diagnosis and monitoring.",
      detail:
        "Better measurement is a quiet but important frontier, because detecting MS activity — especially the smouldering kind — more sensitively would sharpen diagnosis, prognosis, treatment decisions, and clinical trials. The most prominent fluid biomarker is neurofilament light chain (NfL), a protein released into spinal fluid and blood when axons are injured; blood NfL rises with relapses and new lesions, correlates with future disability, and falls with effective treatment, making it a promising, minimally invasive marker of disease activity and treatment response (notably, NfL rose after EBV infection in the studies linking EBV to MS). Related markers such as glial fibrillary acidic protein (GFAP) may reflect the progressive, glial component. On imaging, the central vein sign (a small vein running through a lesion, characteristic of MS) is being studied to improve diagnostic specificity and reduce misdiagnosis, while paramagnetic rim lesions (chronic active 'iron-rim' lesions) mark smouldering inflammation and worse prognosis. Optical coherence tomography (OCT), a quick eye scan, measures thinning of the retinal nerve layers as a window onto neurodegeneration. None of these has fully entered routine care yet — standardization and validation are ongoing — but together they point toward more precise, individualized MS monitoring, and toward trials that can read out faster.",
      sources: [
        {
          label: "Blood biomarkers for multiple sclerosis: neurofilament light chain and beyond",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11245755/",
          publisher: "PMC / NIH (review)",
          year: 2024,
        },
        {
          label:
            "Longitudinal analysis reveals high prevalence of Epstein-Barr virus associated with multiple sclerosis (NfL findings)",
          url: "https://www.science.org/doi/10.1126/science.abj8222",
          publisher: "Science (Bjornevik et al.)",
          year: 2022,
        },
      ],
      evidence: "emerging",
      tags: ["research", "biomarkers", "neurofilament", "central-vein-sign", "oct"],
    },
    {
      id: "rf-honest-hope",
      title: "Honest hope: established vs. hopeful",
      summary:
        "MS research is genuinely vibrant, but it has a long record of promising ideas that failed rigorous testing. Keeping established care separate from hopeful experiments — and being skeptical of hype and 'cures' — protects people while leaving room for real, evidence-based optimism.",
      detail:
        "It is worth stepping back to frame MS research honestly. On one hand, the field has delivered extraordinary, real progress: more than twenty effective disease-modifying therapies, the first treatment for primary progressive MS, the first trial to slow non-relapsing secondary progressive MS, the EBV discovery reframing MS as potentially preventable, and the first human proof that remyelination can be enhanced. That is solid grounds for optimism. On the other hand, MS has repeatedly humbled promising ideas: neuroprotective and remyelinating agents that looked compelling in early studies (high-dose biotin, opicinumab, and others) failed in larger trials, and many 'breakthroughs' announced in press releases did not survive scrutiny. The practical lessons are to distinguish established treatments from investigational ones (the latter belong in clinical trials, not as substitutes for proven care), to weigh evidence by its quality (randomized controlled trials over anecdotes and press releases), to be wary of anyone selling a 'cure' or charging for unproven therapies, and to discuss any experimental option with one's own neurologist. Reputable MS organizations and registered clinical-trial databases are the right places to track legitimate research and find trials. Hope in MS is well founded — but it is best served by clear-eyed skepticism that channels effort and money toward what actually works.",
      sources: [
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
        {
          label: "Disease-Modifying Therapies for MS",
          url: "https://www.nationalmssociety.org/managing-ms/treating-ms/disease-modifying-therapies",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      tags: ["research", "evidence", "skepticism", "hype", "honest-hope"],
    },
  ],
});
