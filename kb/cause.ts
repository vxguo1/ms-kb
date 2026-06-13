import { defineSection } from "./types.js";

/**
 * Cause & risk factors — what is known about why MS happens. MS is not caused by
 * a single thing: it arises from an immune attack on CNS myelin in genetically
 * susceptible people, triggered and shaped by environmental exposures. This
 * section covers the autoimmune mechanism (T cells and the now-central role of B
 * cells), and the risk factors with real evidence behind them: Epstein–Barr
 * virus, low vitamin D / sunlight, smoking, adolescent obesity, genetics
 * (especially HLA-DRB1*15:01), the latitude gradient, and the female
 * predominance.
 *
 * Educational synthesis — not medical advice.
 */
export const cause = defineSection({
  id: "cause",
  title: "Cause & Risk Factors",
  description:
    "Why MS happens: an immune-mediated attack on central-nervous-system myelin in genetically susceptible people, triggered by environmental factors. Covers the immune mechanism (T cells and the major B-cell role) and the evidence-based risk factors — Epstein–Barr virus, low vitamin D, smoking, adolescent obesity, genetics (HLA-DRB1*15:01), the latitude gradient, and the female predominance.",
  entries: [
    {
      id: "cause-multifactorial",
      title: "MS is multifactorial — genes plus environment",
      summary:
        "MS has no single cause. It develops when one or more environmental exposures act, often over years, on a genetically susceptible immune system, leading it to attack CNS myelin. No one inherits MS directly and no one 'catches' it; rather, a combination of factors tips the balance.",
      detail:
        "The honest answer to 'what causes MS?' is that it is multifactorial and not fully understood. The prevailing model is that MS results from a gene–environment interaction: dozens to hundreds of common genetic variants each nudge immune susceptibility upward, and environmental and lifestyle exposures — Epstein–Barr virus infection, low vitamin D / sun exposure, cigarette smoking, and adolescent obesity prominent among them — combine to trigger and sustain an autoimmune attack on the myelin of the brain and spinal cord. Crucially, no single factor is sufficient or, by itself, necessary in the way a mutation causes a single-gene disease: most people with the risk genes or exposures never develop MS, and MS is neither contagious nor inherited in a simple dominant or recessive pattern. The strength of evidence varies by factor, and much of the causal sequence (what comes first, what is cause vs. consequence) is still being worked out. What has become clear is that several of the strongest risk factors — smoking, obesity, low vitamin D — are at least partly modifiable, which has implications for prevention and for people with MS and their relatives.",
      sources: [
        {
          label: "Multiple sclerosis (MedlinePlus Genetics)",
          url: "https://medlineplus.gov/genetics/condition/multiple-sclerosis/",
          publisher: "NIH / National Library of Medicine",
        },
        {
          label: "Multiple sclerosis — Symptoms and causes",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/symptoms-causes/syc-20350269",
          publisher: "Mayo Clinic",
        },
      ],
      tags: ["cause", "etiology", "gene-environment", "multifactorial"],
    },
    {
      id: "cause-immune-mechanism",
      title: "The immune attack: T cells, and the central role of B cells",
      summary:
        "In MS, immune cells that should fight infection instead attack myelin. Autoreactive T cells (both helper and cytotoxic) drive inflammation, but research and treatment success have revealed that B cells are central too — which is why B-cell-depleting drugs are among the most effective therapies.",
      detail:
        "MS is an immune-mediated disease in which adaptive immune cells, normally trained to ignore the body's own tissues, target CNS myelin and the cells that make it. Historically MS was seen primarily as a T-cell disease: autoreactive CD4+ 'helper' T cells (especially pro-inflammatory Th1 and Th17 subsets) and CD8+ cytotoxic T cells cross the blood–brain barrier, are reactivated against myelin antigens, and orchestrate inflammation that damages myelin and axons. That picture is still valid, but a major shift over the past two decades has put B cells at center stage. B cells contribute by presenting antigen to T cells, secreting inflammatory signals, and forming antibody-producing populations; clusters of immune cells (including B cells) can take up residence within the CNS, particularly the meninges, and may help drive the smouldering, progressive component of the disease. The most compelling evidence is therapeutic: drugs that deplete CD20-bearing B cells (ocrelizumab, ofatumumab, ublituximab, rituximab) dramatically reduce relapses and new lesions — far more than would be expected if B cells were bystanders. Innate immune cells, especially CNS-resident microglia, also amplify and sustain damage. MS is thus best understood as a disorder of both adaptive (T and B cell) and innate immunity.",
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
      tags: ["cause", "immunology", "t-cells", "b-cells", "microglia"],
    },
    {
      id: "cause-ebv",
      title: "Epstein–Barr virus: the leading environmental trigger",
      summary:
        "A landmark 2022 study of more than 10 million US military recruits found that infection with Epstein–Barr virus (EBV) — the common virus that causes mono — raised the risk of later developing MS about 32-fold, and MS almost never occurred in people never infected. EBV is now considered a likely necessary (though not sufficient) cause.",
      detail:
        "Epstein–Barr virus, a herpesvirus that infects most of the world's population (usually harmlessly, sometimes causing infectious mononucleosis), has emerged as the strongest known environmental risk factor for MS. The pivotal evidence came in 2022 from Bjornevik and colleagues, who analyzed serum collected over 20 years from more than 10 million young US military personnel. Among those initially EBV-negative, infection with EBV was associated with a roughly 32-fold increase in the risk of subsequently developing MS, whereas infection with other viruses (including the similarly transmitted cytomegalovirus) was not; levels of neurofilament light chain, a marker of nerve damage, rose only after EBV infection. MS essentially did not occur in people who were never infected with EBV. Because EBV infection is so common while MS is rare, EBV is best described as likely necessary but not sufficient — one part of the causal chain that, combined with genetic susceptibility and other factors, can lead to MS, perhaps via molecular mimicry (immune cross-reactivity between an EBV protein and a CNS protein) or chronic B-cell activation. This insight has energized prevention research, including EBV vaccines and antiviral strategies (see Research Frontiers). It does not mean everyone with mono will get MS — the vast majority will not.",
      sources: [
        {
          label:
            "Longitudinal analysis reveals high prevalence of Epstein-Barr virus associated with multiple sclerosis",
          url: "https://www.science.org/doi/10.1126/science.abj8222",
          publisher: "Science (Bjornevik et al.)",
          year: 2022,
        },
        {
          label:
            "Longitudinal analysis reveals high prevalence of Epstein-Barr virus associated with multiple sclerosis (abstract)",
          url: "https://pubmed.ncbi.nlm.nih.gov/35025605/",
          publisher: "PubMed / NIH (Science, Bjornevik et al.)",
          year: 2022,
        },
      ],
      evidence: "established",
      tags: ["cause", "ebv", "epstein-barr", "virus", "trigger"],
    },
    {
      id: "cause-vitamin-d",
      title: "Low vitamin D and sunlight",
      summary:
        "Low vitamin D status and low sun exposure are consistently linked to higher MS risk, helping explain the latitude gradient. A large study of US military personnel found higher blood vitamin D levels predicted lower MS risk, and genetic studies support a causal role — though vitamin D is one factor among several, not a guaranteed shield.",
      detail:
        "The observation that MS becomes more common farther from the equator pointed early on to sunlight and vitamin D, which the skin makes from UVB light. Multiple lines of evidence support a real association. In a landmark prospective study, Munger and colleagues measured stored serum from more than 7 million US military personnel and found that higher circulating 25-hydroxyvitamin D levels were associated with a significantly lower risk of subsequently developing MS, particularly in younger (white) individuals. Low sun exposure independently tracks with higher risk. 'Mendelian randomization' studies — which use genetic variants that set lifelong vitamin D levels — suggest the link is at least partly causal rather than merely correlational, implying that low vitamin D contributes to MS risk and is not only a consequence of the disease. Two cautions follow. First, this is about risk at the population level: most people with low vitamin D never get MS, and vitamin D is one contributor among EBV, smoking, obesity, and genes. Second, while correcting deficiency is sensible and supported for bone and general health, high-dose vitamin D supplementation has not been proven to prevent MS or to change its course in people who already have it (see the complementary-medicine section). Maintaining a healthy vitamin D level is reasonable; megadosing is not a treatment.",
      sources: [
        {
          label: "Serum 25-Hydroxyvitamin D Levels and Risk of Multiple Sclerosis",
          url: "https://jamanetwork.com/journals/jama/fullarticle/204651",
          publisher: "JAMA (Munger et al.)",
          year: 2006,
        },
        {
          label: "Multiple sclerosis (MedlinePlus Genetics)",
          url: "https://medlineplus.gov/genetics/condition/multiple-sclerosis/",
          publisher: "NIH / National Library of Medicine",
        },
      ],
      evidence: "supported",
      tags: ["cause", "vitamin-d", "sunlight", "latitude", "risk-factor"],
    },
    {
      id: "cause-smoking",
      title: "Cigarette smoking",
      summary:
        "Smoking raises the risk of developing MS and is linked to faster progression and worse outcomes once you have it. It is one of the few clearly modifiable risk factors — not smoking, and quitting after diagnosis, are among the most useful things within a person's control.",
      detail:
        "Cigarette smoking is an established, dose-dependent risk factor for MS: smokers are more likely than non-smokers to develop the disease, and the risk rises with the amount and duration of smoking. Beyond onset, smoking is associated with a worse course in people who already have MS — faster accumulation of disability, more rapid transition to secondary progressive MS, greater brain-volume loss on MRI, and possibly reduced response to some disease-modifying therapies. Exposure to passive (second-hand) smoke has also been linked to higher risk. The mechanisms likely include lung irritation and inflammation that promote autoimmunity, direct toxicity of cigarette constituents, and interactions with MS risk genes. The practical importance is large because smoking is modifiable: avoiding smoking lowers risk, and quitting after an MS diagnosis is associated with a slower progression than continuing — one of the clearest examples of a lifestyle change that can measurably help. Stopping smoking is therefore consistently recommended as part of MS care, and support to quit is worthwhile at any stage.",
      sources: [
        {
          label: "Smoking and MS",
          url: "https://www.mssociety.org.uk/living-with-ms/physical-and-mental-health/smoking-and-ms",
          publisher: "MS Society (UK)",
        },
        {
          label: "Multiple sclerosis — Symptoms and causes",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/symptoms-causes/syc-20350269",
          publisher: "Mayo Clinic",
        },
      ],
      evidence: "supported",
      tags: ["cause", "smoking", "modifiable", "progression"],
    },
    {
      id: "cause-obesity",
      title: "Adolescent and childhood obesity",
      summary:
        "Being obese in childhood or adolescence is associated with a higher risk of later developing MS, especially in girls. Excess fat tissue promotes chronic low-grade inflammation and lowers vitamin D, plausibly linking early-life obesity to MS susceptibility.",
      detail:
        "Several large studies have found that higher body-mass index in adolescence — and to some extent childhood — is associated with an increased risk of developing MS in adulthood, with a particularly consistent signal in girls/young women. The association appears specific to early-life obesity rather than adult weight, suggesting a developmental window when excess adiposity influences immune programming. Proposed mechanisms include the chronic low-grade inflammatory state of obesity (fat tissue secretes pro-inflammatory signals such as leptin), lower circulating vitamin D in people with obesity, and interactions with MS genetic risk and with smoking. Genetic (Mendelian randomization) analyses have lent support to a causal contribution of higher BMI to MS risk. As with the other risk factors, this is a population-level effect — most people who were heavier as teenagers never develop MS — but it adds early-life obesity to the small list of potentially modifiable contributors, alongside smoking and vitamin D, and reinforces general public-health messages around healthy weight in young people.",
      sources: [
        {
          label: "Multiple sclerosis (MedlinePlus Genetics)",
          url: "https://medlineplus.gov/genetics/condition/multiple-sclerosis/",
          publisher: "NIH / National Library of Medicine",
        },
        {
          label: "Obesity and childhood weight (causes of MS)",
          url: "https://www.mssociety.org.uk/about-ms/what-is-ms/causes-of-ms",
          publisher: "MS Society (UK)",
        },
      ],
      evidence: "supported",
      tags: ["cause", "obesity", "adolescence", "bmi", "modifiable"],
    },
    {
      id: "cause-genetics",
      title: "Genetics: susceptibility, not inheritance — and HLA-DRB1*15:01",
      summary:
        "MS is not inherited in a simple way, but genes matter. More than 200 common variants raise susceptibility, each by a little. The strongest single signal is the immune-system gene variant HLA-DRB1*15:01. A child of a parent with MS has a few-percent risk — higher than average, but far from certain.",
      detail:
        "MS clusters in families more than chance would predict, but it is not a single-gene disorder and is not passed down in a Mendelian pattern. Instead, susceptibility is polygenic: large international studies (the International Multiple Sclerosis Genetics Consortium) have identified more than 200 genetic variants, overwhelmingly in immune-system genes, that each slightly increase risk. By far the strongest single genetic risk factor lies in the human leukocyte antigen (HLA) region on chromosome 6, which governs immune recognition; the HLA-DRB1*15:01 allele is the best-established MS risk variant and can raise risk roughly two- to three-fold (more if carried in two copies). These variants explain susceptibility, not destiny: they shape how the immune system responds to environmental triggers like EBV. The familial numbers are reassuring in context — the lifetime risk in the general population is well under 1%; a child or sibling of someone with MS has a few-percent risk (often quoted around 2–4%); an identical twin of someone with MS has roughly a 20–30% chance, which — being far below 100% — proves that genes alone do not cause MS and that environment is essential. There is no useful predictive genetic test for MS, and genetic counseling for relatives mainly involves explaining these modest, probabilistic risks.",
      sources: [
        {
          label: "Multiple sclerosis (MedlinePlus Genetics)",
          url: "https://medlineplus.gov/genetics/condition/multiple-sclerosis/",
          publisher: "NIH / National Library of Medicine",
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["cause", "genetics", "hla-drb1", "heritability", "family-risk"],
    },
    {
      id: "cause-latitude-geography",
      title: "The latitude gradient and migration",
      summary:
        "MS becomes more common with distance from the equator in many parts of the world. Migration studies show that moving in childhood shifts a person's risk toward that of their new home — strong evidence that early-life environment (sunlight/vitamin D, infections) shapes MS risk.",
      detail:
        "One of the oldest epidemiological clues in MS is the latitude gradient: in many regions, prevalence increases as one moves away from the equator toward higher (colder, less sunny) latitudes. The gradient is not absolute — it varies by population and has blurred somewhat over time, and there are notable exceptions — but it has been observed often enough to be a real signal pointing to environmental causes, chiefly sunlight/UVB and vitamin D, and possibly infectious exposures. Migration studies sharpen the inference: people who emigrate from a high-risk to a low-risk region (or vice versa) during childhood tend to acquire the risk of their destination, whereas those who move as adults are more likely to keep the risk of their birthplace. This implies a critical early-life window during which environment programs susceptibility, consistent with the timing of EBV infection, adolescent obesity, and childhood vitamin D status. Genetics interacts with geography too — populations of Northern European ancestry carry more risk alleles. The geography of MS is thus a composite of where risk genes are concentrated and where risk-modifying environmental exposures fall.",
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
      ],
      tags: ["cause", "latitude", "geography", "migration", "environment"],
    },
    {
      id: "cause-sex-and-other",
      title: "Sex, hormones, and other suspected factors",
      summary:
        "MS affects women two to three times as often as men, and that ratio has been rising — clues that sex hormones, immune differences, and changing lifestyles play a role. Other suspected or studied contributors include the gut microbiome, salt intake, and shift work, but evidence for these is weaker.",
      detail:
        "Women are diagnosed with MS roughly two to three times as often as men, and several studies suggest this ratio has increased over recent decades, more so for relapsing MS — a shift too fast to be genetic and therefore likely environmental or behavioral (for example changing patterns of smoking, obesity, vitamin D, or childbearing). The female predominance itself implicates sex hormones and sex-based immune differences; relatedly, MS relapses typically decrease during pregnancy (especially the third trimester) and rebound temporarily afterward, a strong hormonal-immunological signal explored in the patient-care section. Men, while less often affected, tend on average to have a somewhat more progressive course. Beyond the well-established factors, researchers are actively studying the gut microbiome (the community of intestinal bacteria, which shapes immune function), high dietary salt, organic solvents, shift work / disrupted sleep, and other exposures; some show intriguing associations, but the evidence is preliminary and none is yet an established cause. The overall message is consistent: MS emerges from many interacting influences, several of them tied to modern environment and lifestyle, acting on a susceptible immune system.",
      sources: [
        {
          label: "Multiple sclerosis (MedlinePlus Genetics)",
          url: "https://medlineplus.gov/genetics/condition/multiple-sclerosis/",
          publisher: "NIH / National Library of Medicine",
        },
        {
          label: "Multiple Sclerosis (MS): Symptoms & Treatment",
          url: "https://my.clevelandclinic.org/health/diseases/17248-multiple-sclerosis",
          publisher: "Cleveland Clinic",
        },
      ],
      tags: ["cause", "sex-ratio", "hormones", "microbiome", "epidemiology"],
    },
  ],
});
