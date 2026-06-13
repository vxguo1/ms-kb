import { defineSection } from "./types.js";

/**
 * Disease courses & progression — how MS unfolds over time and the vocabulary
 * clinicians use to describe it: clinically isolated syndrome (CIS) and
 * radiologically isolated syndrome (RIS); relapsing-remitting (RRMS); secondary
 * progressive (SPMS); primary progressive (PPMS); the active/not-active and
 * progressing/not-progressing modifiers from the 2013 phenotype revisions; the
 * difference between a relapse and true progression; and the modern concepts of
 * PIRA (progression independent of relapse activity) and "smouldering" MS.
 *
 * Educational synthesis — not medical advice.
 */
export const diseaseCourses = defineSection({
  id: "disease-courses",
  title: "Disease Courses & Progression",
  description:
    "How MS unfolds and the terms used to describe it: CIS and RIS, relapsing-remitting (RRMS), secondary progressive (SPMS), and primary progressive (PPMS) MS; the activity/progression modifiers; relapse vs. progression; and the modern understanding of PIRA (progression independent of relapse activity) and smouldering MS as a continuum.",
  entries: [
    {
      id: "dc-cis",
      title: "Clinically isolated syndrome (CIS) — a possible first attack",
      summary:
        "A clinically isolated syndrome is a first episode of neurological symptoms (lasting at least 24 hours) caused by inflammation and demyelination in the CNS. It may or may not turn out to be the first attack of MS; MRI findings strongly influence how likely that is.",
      detail:
        "CIS refers to a first clinical episode of CNS demyelination — for example optic neuritis, a partial spinal-cord syndrome, or a brainstem syndrome — lasting at least 24 hours, in someone who does not yet meet criteria for MS. It is 'isolated' in time: a single event. Whether CIS heralds MS depends largely on the brain MRI: if the scan already shows additional, typical lesions (silent evidence of earlier demyelination), the risk of going on to a second attack and a diagnosis of MS is high; if the MRI is normal, the risk is much lower. The 2017 McDonald criteria allow MS to be diagnosed at the time of a CIS if MRI (and sometimes spinal-fluid) findings demonstrate dissemination in space and time, including the presence of oligoclonal bands — enabling earlier diagnosis than in the past. Because early treatment improves outcomes, people with CIS at high risk of MS are often offered a disease-modifying therapy. Not everyone with CIS develops MS, so careful assessment and follow-up matter.",
      sources: [
        {
          label: "Clinically Isolated Syndrome (CIS)",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/clinically-isolated-syndrome-cis",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Clinically isolated syndrome (CIS)",
          url: "https://www.mssociety.org.uk/about-ms/types-of-ms/clinically-isolated-syndrome-cis",
          publisher: "MS Society (UK)",
        },
      ],
      tags: ["disease-courses", "cis", "first-attack", "diagnosis"],
    },
    {
      id: "dc-ris",
      title: "Radiologically isolated syndrome (RIS) — lesions without symptoms",
      summary:
        "RIS is when an MRI done for some unrelated reason incidentally shows lesions that look like MS, in a person who has never had MS symptoms. It is not MS, but a meaningful fraction of people with RIS later develop CIS or MS, so they are monitored.",
      detail:
        "Radiologically isolated syndrome describes incidental MRI findings highly suggestive of demyelination — discovered on a scan performed for headaches, head injury, or other reasons — in someone with no history of MS-like symptoms and no better explanation. By definition RIS is not a clinical diagnosis of MS, because MS requires clinical evidence of CNS dysfunction. However, RIS is not benign: studies show that a substantial proportion of people with RIS go on to a first clinical event (CIS) or to MS within several years, and certain features (spinal-cord lesions, gadolinium-enhancing lesions, oligoclonal bands, younger age) raise that risk. Management is individualized and evolving: some people are monitored with periodic MRI and clinical review, and recent trials have explored whether early disease-modifying treatment is beneficial for higher-risk RIS. RIS illustrates how MS biology can begin silently, before any symptom appears.",
      sources: [
        {
          label: "Radiologically Isolated Syndrome (RIS)",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/types-of-ms/radiologically-isolated-syndrome",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Radiologically isolated syndrome (RIS)",
          url: "https://www.mssociety.org.uk/about-ms/types-ms/radiologically-isolated-syndrome-ris",
          publisher: "MS Society (UK)",
        },
      ],
      tags: ["disease-courses", "ris", "incidental", "presymptomatic"],
    },
    {
      id: "dc-rrms",
      title: "Relapsing-remitting MS (RRMS)",
      summary:
        "RRMS is the most common form, affecting around 85% of people at diagnosis. It is defined by relapses — episodes of new or worsening symptoms — followed by remissions in which symptoms partly or fully recover. Between relapses the disease is clinically stable, though damage can still accrue silently.",
      detail:
        "Relapsing-remitting MS is the pattern in roughly 85% of people at the time of diagnosis. It is characterized by clearly defined relapses (also called attacks, exacerbations, or flares): the appearance of new neurological symptoms, or the marked worsening of existing ones, developing over hours to days, lasting more than 24 hours, and not explained by fever or infection. Relapses are followed by remissions — periods of partial or complete recovery during which the disease does not visibly progress. Early in RRMS, recovery from relapses is often good; over time it may become less complete, leaving residual deficits that accumulate. A crucial modern caveat is that 'stable' between relapses can be misleading: MRI may reveal new silent lesions, and disability can creep upward independent of relapses (see PIRA). RRMS is the form for which the widest array of disease-modifying therapies exists, and effective treatment markedly reduces relapse rate and new lesion formation. RRMS can, after years, evolve into secondary progressive MS.",
      sources: [
        {
          label: "Defining the clinical course of multiple sclerosis: the 2013 revisions",
          url: "https://www.neurology.org/doi/10.1212/WNL.0000000000000560",
          publisher: "Neurology (Lublin et al.)",
          year: 2014,
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["disease-courses", "rrms", "relapse", "remission"],
    },
    {
      id: "dc-spms",
      title: "Secondary progressive MS (SPMS)",
      summary:
        "SPMS is a later phase that can follow RRMS, in which disability worsens steadily over time with fewer or no distinct relapses. The transition is gradual and only clear in retrospect. Effective early treatment of RRMS appears to delay or reduce the shift to SPMS.",
      detail:
        "Secondary progressive MS is defined by a change in the underlying pattern: after an initial relapsing-remitting course, the disease begins to progress steadily, with disability accumulating gradually whether or not relapses still occur. SPMS can be 'active' (with superimposed relapses or new MRI activity) or 'not active', and 'with progression' or 'without progression' in a given period. Historically, before effective therapies, a large majority of people with RRMS transitioned to SPMS over one to two decades; modern disease-modifying treatment appears to delay or reduce this transition, though long-term data are still maturing. The shift to SPMS is notoriously hard to pinpoint — there is no single test, and it is often recognized only looking back over months to years of slow change. SPMS reflects the neurodegenerative side of MS coming to the fore, which is why it has been harder to treat than the relapsing phase; siponimod is approved for active SPMS, and the field is actively pursuing therapies (such as BTK inhibitors) for the progressive component.",
      sources: [
        {
          label: "Defining the clinical course of multiple sclerosis: the 2013 revisions",
          url: "https://www.neurology.org/doi/10.1212/WNL.0000000000000560",
          publisher: "Neurology (Lublin et al.)",
          year: 2014,
        },
        {
          label: "Multiple Sclerosis (MS): Symptoms & Treatment",
          url: "https://my.clevelandclinic.org/health/diseases/17248-multiple-sclerosis",
          publisher: "Cleveland Clinic",
        },
      ],
      tags: ["disease-courses", "spms", "progression", "transition"],
    },
    {
      id: "dc-ppms",
      title: "Primary progressive MS (PPMS)",
      summary:
        "About 10–15% of people have PPMS, in which disability worsens gradually from the very start — usually as a slowly worsening difficulty walking — without early relapses or remissions. It is diagnosed at a slightly older average age and affects men and women more equally.",
      detail:
        "In primary progressive MS, the disease worsens steadily from onset, without the relapses and remissions that define RRMS. The most common presentation is a gradually progressive problem with walking (a spastic paraparesis from spinal-cord involvement), though other patterns occur. PPMS accounts for roughly 10–15% of MS, tends to begin about a decade later than RRMS (often in the 40s–50s), and — unlike relapsing MS — affects men and women in roughly equal numbers. Diagnosis can be challenging and is sometimes delayed, because there is no acute attack to prompt evaluation; the 2017 McDonald criteria provide a specific pathway requiring one year of disability progression plus supportive MRI and/or spinal-fluid findings. PPMS can still be 'active' (occasional new MRI lesions or rare relapses) or 'not active'. Treatment historically lagged behind relapsing MS, but ocrelizumab (a B-cell-depleting antibody) became the first therapy shown to slow progression in PPMS and is approved for it; symptomatic and rehabilitative care are central throughout.",
      sources: [
        {
          label: "Ocrelizumab versus Placebo in Primary Progressive Multiple Sclerosis",
          url: "https://www.nejm.org/doi/full/10.1056/nejmoa1606468",
          publisher: "New England Journal of Medicine (Montalban et al., ORATORIO)",
          year: 2017,
        },
        {
          label: "Defining the clinical course of multiple sclerosis: the 2013 revisions",
          url: "https://www.neurology.org/doi/10.1212/WNL.0000000000000560",
          publisher: "Neurology (Lublin et al.)",
          year: 2014,
        },
      ],
      tags: ["disease-courses", "ppms", "progression", "ocrelizumab"],
    },
    {
      id: "dc-activity-modifiers",
      title: "Activity and progression modifiers (the 2013 phenotypes)",
      summary:
        "The 2013 revised phenotype definitions describe each person's MS not just by course but by whether it is currently 'active' (new relapses or MRI lesions) and, in progressive forms, whether it is 'progressing'. These modifiers guide treatment decisions better than the old labels alone.",
      detail:
        "In 2014, an international committee (Lublin and colleagues) updated how MS courses are described, recognizing that fixed labels like RRMS and SPMS capture only part of the picture. The refinement adds two time-stamped modifiers reassessed periodically. First, disease activity: 'active' means there has been a clinical relapse and/or new or enlarging or gadolinium-enhancing lesions on MRI over a defined interval; 'not active' means none. Second, for progressive forms, progression: 'with progression' versus 'without progression' over the interval. Combined with CIS as an added phenotype, this yields practical descriptors such as 'active RRMS', 'SPMS, active, with progression', or 'PPMS, not active, without progression'. This matters because regulatory approvals and treatment choices increasingly hinge on activity and progression rather than the broad course name — for example, several drugs are indicated specifically for 'active' secondary progressive disease. The framework reinforced the view of MS as a dynamic continuum and put MRI monitoring at the heart of follow-up.",
      sources: [
        {
          label: "Defining the clinical course of multiple sclerosis: the 2013 revisions",
          url: "https://pubmed.ncbi.nlm.nih.gov/25732366/",
          publisher: "PubMed / NIH (Neurology, Lublin et al.)",
          year: 2014,
        },
        {
          label: "Disease-Modifying Therapies for MS",
          url: "https://www.nationalmssociety.org/managing-ms/treating-ms/disease-modifying-therapies",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      tags: ["disease-courses", "phenotypes", "active", "mri-activity"],
    },
    {
      id: "dc-relapse-vs-progression",
      title: "Relapse vs. progression — two different processes",
      summary:
        "A relapse is a discrete flare of new inflammation that often partly recovers. Progression is the slow, steady worsening that does not recover. Telling them apart is central to MS care because they reflect different biology and respond to different (or, for progression, still-limited) treatments.",
      detail:
        "Two fundamentally different processes drive disability in MS. A relapse (attack) is an acute event: a new focus of inflammatory demyelination produces new symptoms over days, which then stabilize and often improve partially or fully as inflammation settles and some repair occurs. Progression, by contrast, is insidious and cumulative: a gradual, generally irreversible worsening of function over months to years, reflecting ongoing neurodegeneration and axon loss rather than a single new lesion. The distinction is practical. Relapses are treated acutely (corticosteroids, sometimes plasma exchange) and prevented by disease-modifying therapies, which are highly effective against inflammatory activity. Progression has been far harder to treat, because current anti-inflammatory drugs do less against the smouldering, diffuse process behind it. Complicating matters, a temporary worsening can also be a 'pseudo-relapse' (see Symptoms) — old symptoms re-emerging due to heat, infection, or fatigue, without new damage — which should not be mistaken for a true relapse. Sorting relapse from progression from pseudo-relapse shapes treatment, expectations, and the assessment of whether a therapy is working.",
      sources: [
        {
          label: "Multiple sclerosis — Symptoms and causes",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/symptoms-causes/syc-20350269",
          publisher: "Mayo Clinic",
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["disease-courses", "relapse", "progression", "pseudo-relapse"],
    },
    {
      id: "dc-pira",
      title: "PIRA — progression independent of relapse activity",
      summary:
        "PIRA describes disability that accumulates steadily even when relapses are well controlled. Analyses of clinical trials found that much of the long-term disability in 'relapsing' MS actually builds up between relapses — reshaping how MS is understood and treated.",
      detail:
        "One of the most important conceptual shifts of the last decade is the recognition of PIRA — progression independent of relapse activity. In a influential 2020 pooled analysis of two large ocrelizumab trials, Kappos and colleagues found that the majority of confirmed disability accumulation in people with typical relapsing MS occurred not from relapses but in their absence — a 'silent' progression operating beneath the relapsing surface. This means that even when a disease-modifying therapy successfully suppresses relapses and new MRI lesions, disability can still slowly advance. PIRA has several consequences: it argues that relapsing and progressive MS are not separate diseases but two faces of one continuum; it raises the bar for what 'good control' of MS means (no relapses is not the same as no progression); and it has become a key outcome in trials of next-generation drugs (such as BTK inhibitors) aimed at the progressive biology. For people with MS, PIRA explains the sometimes confusing experience of slowly worsening function despite being 'relapse-free', and underscores why monitoring goes beyond counting relapses.",
      sources: [
        {
          label:
            "Contribution of Relapse-Independent Progression vs Relapse-Associated Worsening to Overall Confirmed Disability Accumulation in Typical Relapsing Multiple Sclerosis",
          url: "https://jamanetwork.com/journals/jamaneurology/fullarticle/2766801",
          publisher: "JAMA Neurology (Kappos et al.)",
          year: 2020,
        },
        {
          label: "Disease-Modifying Therapies for MS",
          url: "https://www.nationalmssociety.org/managing-ms/treating-ms/disease-modifying-therapies",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      evidence: "emerging",
      tags: ["disease-courses", "pira", "progression", "continuum"],
    },
    {
      id: "dc-smouldering",
      title: '"Smouldering" MS and chronic active lesions',
      summary:
        "Smouldering MS refers to slow, ongoing CNS damage that continues quietly beneath the relapsing disease — driven by compartmentalized inflammation behind the blood–brain barrier, chronic active lesions, and microglial activity. It is thought to underlie PIRA and is a major target of current research.",
      detail:
        "'Smouldering' MS is the increasingly used term for the slow-burning, diffuse disease activity that persists even when overt relapses and new contrast-enhancing lesions are absent. Unlike the sharp, blood–brain-barrier-breaching inflammation of a relapse, smouldering activity is thought to be 'compartmentalized' within the CNS — including chronic active lesions (also called slowly expanding lesions or 'iron-rim' lesions, where a rim of activated microglia and macrophages keeps expanding the lesion edge), meningeal immune-cell aggregates, and widespread microglial activation and neurodegeneration. This biology is believed to drive PIRA and much of the transition to and progression within SPMS and PPMS. It helps explain a central frustration of MS care: today's most effective drugs, which excel at stopping relapses and acute lesions, are less able to halt this quieter process. Consequently, smouldering MS is a leading research target — for brain-penetrant drugs such as BTK inhibitors, for advanced MRI and biomarker measures (paramagnetic rim lesions, neurofilament light chain) to detect it, and for the broader goal of protecting and repairing the nervous system. The concept is still being refined, but it has reframed what it means to truly control MS.",
      sources: [
        {
          label:
            "Contribution of Relapse-Independent Progression vs Relapse-Associated Worsening to Overall Confirmed Disability Accumulation in Typical Relapsing Multiple Sclerosis",
          url: "https://jamanetwork.com/journals/jamaneurology/fullarticle/2766801",
          publisher: "JAMA Neurology (Kappos et al.)",
          year: 2020,
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      evidence: "emerging",
      tags: ["disease-courses", "smouldering", "chronic-active-lesions", "microglia", "progression"],
    },
  ],
});
