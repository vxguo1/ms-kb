import { defineSection } from "./types.js";

/**
 * Overview — the plain-language orientation to multiple sclerosis (MS): what it
 * is, the immune attack on myelin (and the axonal damage beneath it), the
 * relapsing vs. progressive courses, what can and cannot be treated today, who
 * it affects, and why its hallmark is unpredictability. Deeper mechanism,
 * causes, disease courses, diagnosis, symptoms, and treatment each have their
 * own section.
 *
 * Educational synthesis — not medical advice.
 */
export const overview = defineSection({
  id: "overview",
  title: "Overview & Pathophysiology",
  description:
    "A plain-language orientation to multiple sclerosis — an immune-mediated, demyelinating disease of the brain, spinal cord, and optic nerves; the attack on myelin and the underlying nerve-fibre damage; its relapsing and progressive courses; what is treatable today and what is not yet; who it affects; and why unpredictability is its defining feature.",
  entries: [
    {
      id: "overview-what-is-ms",
      title: "What multiple sclerosis is",
      summary:
        "MS is a chronic, immune-mediated disease in which the body's own immune system attacks myelin — the protective insulation around nerve fibres — in the brain, spinal cord, and optic nerves. This disrupts the electrical signals nerves carry, producing symptoms that can affect almost any function. There is no cure yet, but many effective treatments exist.",
      detail:
        "Multiple sclerosis is the most common chronic inflammatory, demyelinating disease of the central nervous system (CNS) — the brain, spinal cord, and optic nerves. In MS, the immune system, which normally defends against infection, mistakenly attacks myelin, the fatty sheath that insulates nerve fibres (axons) and lets them conduct electrical impulses quickly and reliably. The damage leaves areas of inflammation and scarring called lesions or plaques — 'sclerosis' means scarring, and 'multiple' reflects that these scars are scattered in space (different CNS locations) and time. Where myelin is stripped, signals slow, distort, or fail, and the underlying axons can be injured directly, which is the main driver of lasting disability. Because the CNS controls so much, symptoms are wide-ranging: vision loss, numbness, weakness, imbalance, fatigue, bladder problems, and cognitive change, among many others. MS is not contagious, not directly inherited in a simple way, and not usually fatal; most people with MS have a near-normal or modestly reduced life expectancy. There is no cure, but a large and growing set of disease-modifying therapies can reduce relapses and new damage, and symptoms can be actively managed.",
      sources: [
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
        {
          label: "Multiple sclerosis — Symptoms and causes",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/symptoms-causes/syc-20350269",
          publisher: "Mayo Clinic",
        },
        {
          label: "Multiple sclerosis",
          url: "https://www.nhs.uk/conditions/multiple-sclerosis/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["overview", "definition", "demyelination", "myelin", "cns"],
    },
    {
      id: "overview-myelin-and-axons",
      title: "Myelin, the immune attack, and the nerve damage beneath",
      summary:
        "Myelin speeds nerve signals like insulation on a wire. In MS the immune system damages myelin (demyelination) and the cells that make it, and also injures the nerve fibres themselves. Early on the body can repair some myelin and symptoms recover; over time, accumulating axon loss drives permanent disability.",
      detail:
        "Healthy myelin, made by cells called oligodendrocytes, wraps axons and enables fast 'saltatory' conduction of nerve impulses. In MS, immune cells cross from the bloodstream into the CNS and trigger inflammation that strips myelin and damages oligodendrocytes — demyelination. A demyelinated nerve conducts poorly or not at all, which produces symptoms. Two facts shape the whole disease. First, the CNS has some capacity to repair myelin (remyelination) and to reroute function, which is why early relapses often improve partially or fully. Second, and more ominously, the inflammatory process also injures and severs the axons themselves, and remyelination becomes less efficient over time; this cumulative neuro-axonal loss — not the inflammation alone — is the principal cause of the slow, permanent disability that can build up over years. Modern understanding therefore frames MS as both an inflammatory disease (relapses, new MRI lesions) and a neurodegenerative one (progression), with the two overlapping. This is why controlling inflammation early, before axons are lost, matters so much, and why protecting and repairing the nervous system is a central research goal.",
      sources: [
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
        {
          label: "Multiple sclerosis (MedlinePlus Genetics)",
          url: "https://medlineplus.gov/genetics/condition/multiple-sclerosis/",
          publisher: "NIH / National Library of Medicine",
        },
      ],
      tags: ["overview", "myelin", "axon", "remyelination", "neurodegeneration"],
    },
    {
      id: "overview-relapsing-vs-progressive",
      title: "Relapsing and progressive MS — a single spectrum",
      summary:
        "Most people start with relapsing-remitting MS (RRMS): flare-ups of new symptoms (relapses) followed by partial or full recovery. Over years, some transition to secondary progressive MS, with steady worsening. A minority have primary progressive MS, which worsens gradually from the start. Increasingly these are seen as points on one continuum.",
      detail:
        "MS is traditionally divided into courses. About 85% of people are diagnosed with relapsing-remitting MS (RRMS), defined by clearly demarcated relapses (also called attacks, flares, or exacerbations) — new or worsening neurological symptoms lasting more than 24 hours — followed by periods of remission with partial or complete recovery. After many years, a substantial fraction of untreated RRMS evolves into secondary progressive MS (SPMS), in which disability accumulates steadily with fewer or no distinct relapses. Roughly 10–15% have primary progressive MS (PPMS) from onset: gradual worsening, usually of walking, without early relapses. A first single episode that may or may not become MS is called a clinically isolated syndrome (CIS). These phenotypes guide treatment and prognosis, but the modern view is that MS is better understood as a continuum: relapsing and progressive biology coexist in the same person, and disability can creep upward even when relapses are controlled (see 'PIRA' and 'smouldering MS'). The disease courses, and what separates a relapse from true progression, are detailed in their own section.",
      sources: [
        {
          label: "Defining the clinical course of multiple sclerosis: the 2013 revisions",
          url: "https://www.neurology.org/doi/10.1212/WNL.0000000000000560",
          publisher: "Neurology (Lublin et al.)",
          year: 2014,
        },
        {
          label: "Disease-Modifying Therapies for MS",
          url: "https://www.nationalmssociety.org/managing-ms/treating-ms/disease-modifying-therapies",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      tags: ["overview", "rrms", "spms", "ppms", "cis", "course"],
    },
    {
      id: "overview-symptoms-range",
      title: "Why symptoms vary so widely",
      summary:
        "Because MS lesions can occur anywhere in the brain, spinal cord, or optic nerves, almost any neurological function can be affected — and no two people have quite the same pattern. Common features include fatigue, vision problems, numbness, weakness, imbalance, bladder issues, pain, and changes in thinking and mood.",
      detail:
        "MS has earned the description 'the disease of a thousand faces' because the location of each lesion determines the symptom. A lesion in the optic nerve causes painful vision loss (optic neuritis); in the spinal cord, numbness, weakness, or bladder trouble; in the cerebellum or its connections, tremor and imbalance; in the brainstem, double vision or vertigo. Among the most common and disabling symptoms is fatigue, which many people rank as their single worst problem. Others include sensory disturbances (numbness, tingling, the electric-shock 'Lhermitte's sign'), muscle weakness and spasticity, walking and balance difficulty, bladder and bowel dysfunction, pain, sexual dysfunction, heat sensitivity, cognitive changes (especially slowed processing and memory), and depression. The mix and severity differ enormously from person to person and can change over time. Importantly, a true worsening can be either a relapse (new inflammation) or, sometimes, a temporary 'pseudo-relapse' provoked by heat, infection, or fatigue — a distinction that matters for treatment and is covered in the symptoms section.",
      sources: [
        {
          label: "Multiple sclerosis — Symptoms and causes",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/symptoms-causes/syc-20350269",
          publisher: "Mayo Clinic",
        },
        {
          label: "Multiple Sclerosis (MS): Symptoms & Treatment",
          url: "https://my.clevelandclinic.org/health/diseases/17248-multiple-sclerosis",
          publisher: "Cleveland Clinic",
        },
      ],
      tags: ["overview", "symptoms", "fatigue", "variability"],
    },
    {
      id: "overview-treatable-not-curable",
      title: "No cure yet — but highly treatable",
      summary:
        "There is no cure for MS, but it is one of the most treatable chronic neurological diseases: more than 20 disease-modifying therapies can cut relapses and new MRI damage, and many symptoms can be eased. Starting effective treatment early, before damage accumulates, gives the best long-term outcome.",
      detail:
        "Two messages must be held together. First, no treatment yet cures MS or reliably reverses established disability, and the slow progressive component remains the hardest part to treat. Second, MS care has been transformed since the 1990s: there are now more than twenty approved disease-modifying therapies (DMTs) that reduce the frequency of relapses, the number of new inflammatory lesions on MRI, and — for many — the rate of disability accumulation. These range from older injectables to oral drugs and powerful infused monoclonal antibodies, and one (ocrelizumab) is approved for primary progressive MS. Alongside DMTs, relapses can be shortened with steroids, and the full range of symptoms — fatigue, spasticity, bladder problems, pain, mood, walking — can be actively managed by a multidisciplinary team with medication, rehabilitation, and self-management. A central, evidence-based principle of modern MS care is to treat early and effectively, because much of the irreversible nerve loss happens early and silently; delaying effective therapy can cost function that cannot be recovered. Honest hope in MS rests on this combination of genuinely effective treatment now and a very active research pipeline.",
      sources: [
        {
          label: "Disease-Modifying Therapies for MS",
          url: "https://www.nationalmssociety.org/managing-ms/treating-ms/disease-modifying-therapies",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple sclerosis — Diagnosis and treatment",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/drc-20350274",
          publisher: "Mayo Clinic",
        },
      ],
      tags: ["overview", "treatment", "dmt", "early-treatment", "prognosis"],
    },
    {
      id: "overview-who-it-affects",
      title: "Who multiple sclerosis affects",
      summary:
        "MS affects roughly 2.9 million people worldwide. It is usually diagnosed between ages 20 and 40, and affects women two to three times as often as men. It is more common farther from the equator and in people of Northern European ancestry, though it occurs in every population.",
      detail:
        "MS is the most common disabling neurological disease of young adults. The Atlas of MS estimated about 2.8–2.9 million people living with MS worldwide in 2020, with prevalence rising. Onset is typically between ages 20 and 40 (though it occurs in children and older adults too), and it strikes women far more often than men — current estimates put the ratio at roughly 2:1 to 3:1, and the female predominance appears to be increasing. Prevalence rises with distance from the equator (the 'latitude gradient'), is higher in North America and Northern Europe, and is greatest in people of Northern European descent — although MS is found in every region and ancestry, and is increasingly recognized in populations once thought to be low-risk. These demographic patterns are clues to causation: the sex difference points to hormonal and immune factors, and the geography points to environmental contributors such as low vitamin D / sunlight, Epstein–Barr virus, and smoking, explored in the Causes section. Because MS is rarely fatal and usually begins early, many people live with it for decades, which is why long-term, life-course care matters.",
      sources: [
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
        {
          label: "Multiple sclerosis (MedlinePlus Genetics)",
          url: "https://medlineplus.gov/genetics/condition/multiple-sclerosis/",
          publisher: "NIH / National Library of Medicine",
        },
      ],
      tags: ["overview", "epidemiology", "demographics", "sex-ratio", "latitude"],
    },
    {
      id: "overview-unpredictability",
      title: "Living with unpredictability",
      summary:
        "Perhaps the defining feature of MS is uncertainty: relapses can come without warning, recovery is variable, and the long-term course is hard to predict at diagnosis. This unpredictability shapes the emotional experience of MS as much as any single symptom, and is part of why good information and support matter.",
      detail:
        "More than its individual symptoms, what people with MS often describe as hardest is not knowing what comes next. A relapse can appear suddenly and resolve fully — or leave lasting deficits. Two people diagnosed the same year can have very different decades ahead. At diagnosis, clinicians can offer probabilities (most people do not end up using a wheelchair; many remain employed and active for years) but not certainty for the individual. Several features soften this uncertainty: prognosis is, on average, far better than it was a generation ago thanks to effective DMTs; MRI and biomarkers increasingly help gauge disease activity; and 'invisible' symptoms such as fatigue and cognitive change — long dismissed — are now recognized and addressed. Understanding the disease, building a trusted care team, planning flexibly, and connecting with peer support and reputable organizations (such as the National MS Society and the MS Trust) all help people regain a sense of agency. The sections that follow aim to make MS more knowable: its causes, courses, diagnosis, symptoms, treatments, therapies, and the practicalities of living well with it.",
      sources: [
        {
          label: "Multiple sclerosis",
          url: "https://www.nhs.uk/conditions/multiple-sclerosis/",
          publisher: "NHS (UK)",
        },
        {
          label: "Multiple Sclerosis (MS): Symptoms & Treatment",
          url: "https://my.clevelandclinic.org/health/diseases/17248-multiple-sclerosis",
          publisher: "Cleveland Clinic",
        },
      ],
      tags: ["overview", "uncertainty", "prognosis", "living-with-ms", "support"],
    },
  ],
});
