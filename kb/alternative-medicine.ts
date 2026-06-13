import { defineSection } from "./types.js";

/**
 * Complementary & alternative medicine — approaches people with MS commonly try
 * alongside (or instead of) conventional care, presented with honest evidence
 * grading and safety flags. Covers the general frame (and why interactions and
 * "cures" matter), vitamin D, diet (the hype vs. the evidence — Wahls, Swank),
 * cannabis for spasticity (some real evidence), exercise/mind-body approaches,
 * supplements, and outright unproven or dangerous treatments to avoid (CCSVI
 * "liberation", bee venom, chelation, miracle "cures").
 *
 * Evidence-graded, NOT endorsed. Educational synthesis — not medical advice;
 * discuss any complementary approach with your care team.
 */
export const alternativeMedicine = defineSection({
  id: "alternative-medicine",
  title: "Complementary & Alternative Medicine",
  description:
    "Complementary and alternative approaches in MS, evidence-graded with safety flags: the general frame, vitamin D, diet (hype vs. evidence — Wahls and Swank), cannabis for spasticity, exercise and mind-body approaches, supplements, and unproven or dangerous treatments to avoid. Evidence-graded, not endorsed.",
  entries: [
    {
      id: "alt-overview-evidence-safety",
      title: "Using complementary approaches wisely",
      summary:
        "Many people with MS try complementary therapies, and some (like exercise) are genuinely helpful. The keys are to grade each by evidence, tell your care team (some supplements interact with MS drugs or distort tests), never replace proven treatment with unproven ones, and be deeply skeptical of anything promising a cure.",
      detail:
        "Complementary and alternative medicine (CAM) is widely used by people with MS, understandably so given the disease's uncertainty and the appeal of taking active steps. A sensible approach rests on a few principles. First, evidence varies enormously: some 'complementary' approaches — notably exercise, and stress and mind-body techniques — have real supporting evidence and are part of good care, while many supplements and special diets have weak or no evidence, and some popular claims are outright false. Second, 'natural' does not mean safe or inert: supplements can have side effects, interact with disease-modifying or symptomatic drugs, affect the immune system in unhelpful ways, or distort laboratory tests (high-dose biotin is a notable example). So anything taken should be disclosed to the care team. Third, complementary should mean alongside, not instead of: the real danger is abandoning proven, effective treatment in favor of unproven alternatives, which can allow preventable damage. Fourth, be highly skeptical of anything marketed as a 'cure' for MS, of practitioners who tell you to stop your prescribed therapy, and of treatments sold at high cost outside the evidence base. Reputable sources (such as NCCIH and major MS organizations) grade the evidence honestly. Used with these safeguards, some complementary approaches can support wellbeing without displacing effective medical care.",
      sources: [
        {
          label: "Multiple Sclerosis (NCCIH)",
          url: "https://www.nccih.nih.gov/health/multiple-sclerosis",
          publisher: "NIH / National Center for Complementary and Integrative Health",
        },
        {
          label: "Diet & Nutrition for Multiple Sclerosis",
          url: "https://www.nationalmssociety.org/managing-ms/living-with-ms/diet-exercise-and-healthy-behaviors/diet-nutrition",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      tags: ["alternative-medicine", "evidence", "safety", "interactions"],
    },
    {
      id: "alt-vitamin-d",
      title: "Vitamin D — risk factor vs. treatment",
      summary:
        "Low vitamin D is linked to higher MS risk, so correcting deficiency makes sense for general health. But taking high-dose vitamin D has not been proven to reduce relapses or slow MS in people who already have it — randomized trials have been largely negative. Avoid megadosing, which can be harmful.",
      detail:
        "Vitamin D occupies a confusing middle ground in MS, and the distinction between risk factor and treatment is crucial. On the risk side, the evidence is reasonably strong: low vitamin D status is associated with higher risk of developing MS, and genetic studies suggest this is at least partly causal (see Causes). That justifies ensuring adequate vitamin D and correcting deficiency, which is sensible for bone and general health anyway. On the treatment side, however, the hope that high-dose vitamin D supplements would reduce relapses or slow disability in people who already have MS has largely not been borne out: major randomized controlled trials (such as SOLAR and VIDAMS) of high-dose vitamin D added to standard therapy did not show a clear reduction in relapses or disease activity on their primary outcomes, though some found minor MRI signals. So vitamin D is not an effective disease-modifying treatment. Practically, most clinicians check vitamin D levels and recommend supplementation to reach a normal level if deficient, using moderate doses; very high 'megadoses' are not proven to help and can cause harm (high calcium levels, kidney stones). Vitamin D should complement, never replace, proven disease-modifying therapy.",
      sources: [
        {
          label: "Serum 25-Hydroxyvitamin D Levels and Risk of Multiple Sclerosis",
          url: "https://jamanetwork.com/journals/jama/fullarticle/204651",
          publisher: "JAMA (Munger et al.)",
          year: 2006,
        },
        {
          label: "Supplements for Multiple Sclerosis",
          url: "https://www.nationalmssociety.org/managing-ms/living-with-ms/diet-exercise-and-healthy-behaviors/diet-nutrition/vitamin-mineral-and-supplements",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      evidence: "mixed",
      tags: ["alternative-medicine", "vitamin-d", "supplement", "risk-factor"],
    },
    {
      id: "alt-diet",
      title: "Diet — the hype vs. the evidence (Wahls, Swank, and others)",
      summary:
        "Many MS diets are promoted (Wahls, Swank, paleo, keto, anti-inflammatory), often with bold claims. A generally healthy, balanced diet supports overall health and may help fatigue and weight, but no specific diet has been proven to slow MS. Evidence is mostly weak; beware restrictive, costly, or 'cure' diets.",
      detail:
        "Diet is one of the most heavily marketed areas in MS, with numerous specific regimens claiming to control or reverse the disease — the Wahls protocol (a modified paleo diet), the Swank diet (very low saturated fat), the Overcoming MS (Jelinek) diet, ketogenic, intermittent fasting, and various 'anti-inflammatory' plans. The honest evidence picture is modest. There is good reason to eat well: a balanced, generally heart-healthy diet supports overall health, helps manage weight and comorbidities (which affect MS outcomes), and may improve energy and fatigue. Some small studies of specific diets have reported improvements in self-rated fatigue and quality of life — for example, a National MS Society-supported study comparing the Wahls and Swank diets found both were associated with reduced fatigue and better quality of life — but these studies are typically small, short, rely on subjective self-report, and cannot show that any diet slows the underlying disease or prevents disability. No diet has been proven to modify MS disease course. The practical guidance: favor a balanced, nutritious, sustainable diet; be cautious about highly restrictive, expensive, or socially isolating regimens (which can risk nutritional deficiencies and are hard to maintain); ignore claims of dietary 'cures'; and discuss major dietary changes, especially restrictive ones, with the care team or a dietitian. Diet is a reasonable wellness lever, not a substitute for disease-modifying therapy.",
      sources: [
        {
          label: "Diet & Nutrition for Multiple Sclerosis",
          url: "https://www.nationalmssociety.org/managing-ms/living-with-ms/diet-exercise-and-healthy-behaviors/diet-nutrition",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Dietary Studies in Multiple Sclerosis",
          url: "https://www.nationalmssociety.org/managing-ms/living-with-ms/diet-exercise-and-healthy-behaviors/diet-nutrition/dietary-studies",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      evidence: "mixed",
      tags: ["alternative-medicine", "diet", "wahls", "swank", "nutrition"],
    },
    {
      id: "alt-cannabis",
      title: "Cannabis and cannabinoids for spasticity and pain",
      summary:
        "Cannabis-based products have some genuine evidence for easing MS spasticity and possibly pain. A regulated oromucosal spray (nabiximols/Sativex) is licensed for MS spasticity in several countries. Benefits are modest, side effects and legal status vary, and cannabis does not slow MS.",
      detail:
        "Among complementary approaches, cannabinoids have some of the better evidence in MS — specifically for symptom relief, not disease modification. Controlled trials and reviews indicate that cannabis-based medicines can modestly reduce spasticity (muscle stiffness and spasms) and may help certain pain, particularly when conventional treatments are insufficient. The clearest example is nabiximols (brand name Sativex), a regulated oromucosal spray containing balanced THC and CBD, which is licensed in a number of countries (including the UK) specifically for moderate-to-severe MS spasticity that has not responded adequately to other treatments; in studies a meaningful proportion of patients report worthwhile reduction in spasticity. Evidence is more mixed for objective (versus patient-reported) measures — the large UK CAMS study, for instance, found subjective benefit but limited objective change — and for symptoms beyond spasticity and pain. Important caveats apply: benefits are generally modest; side effects include dizziness, fatigue, dry mouth, and effects on mood and cognition (the last a concern given MS-related cognitive change); smoked cannabis carries respiratory risks and less predictable dosing than regulated products; legal status and availability vary widely; and cannabinoids do not slow or modify MS itself. Anyone considering cannabis for MS should discuss it with their clinician, including interactions and local legality, and view it as a symptomatic option rather than a treatment for the disease.",
      sources: [
        {
          label: "Cannabis treatments and therapies for MS",
          url: "https://www.mssociety.org.uk/living-with-ms/treatments-and-therapies/cannabis",
          publisher: "MS Society (UK)",
        },
        {
          label: "Multiple Sclerosis (NCCIH)",
          url: "https://www.nccih.nih.gov/health/multiple-sclerosis",
          publisher: "NIH / National Center for Complementary and Integrative Health",
        },
      ],
      evidence: "supported",
      tags: ["alternative-medicine", "cannabis", "nabiximols", "spasticity", "pain"],
    },
    {
      id: "alt-exercise-mind-body",
      title: "Exercise, yoga, and mind-body approaches",
      summary:
        "Exercise is the complementary approach with the strongest evidence in MS, improving fatigue, mobility, mood, and fitness. Mind-body practices — yoga, tai chi, mindfulness, relaxation — can help fatigue, stress, mood, and balance, and are generally safe. These are legitimately useful adjuncts.",
      detail:
        "Some 'complementary' approaches are not fringe at all but evidence-based components of good MS care, and exercise leads the list. As detailed in the Therapy section, regular, tailored exercise improves strength, walking, balance, fitness, fatigue, mood, and quality of life, and is recommended for nearly everyone with MS at whatever level is achievable; once discouraged, it is now firmly supported. Mind-body practices also have a reasonable and growing evidence base for MS-related symptoms: yoga and tai chi may improve balance, flexibility, fatigue, and wellbeing (and are easily adapted for different ability levels, including seated versions); mindfulness-based interventions and relaxation techniques can reduce stress, anxiety, and depression and may help fatigue and pain; and cognitive-behavioral approaches help mood and adjustment. These approaches are generally safe, low-cost, and empowering, with the main caution being to adapt them to one's abilities (and heat sensitivity) and to choose qualified instructors, ideally experienced with neurological conditions. Acupuncture and massage are sometimes used for symptom relief such as pain or stress; evidence is limited but they are usually low-risk when performed by trained practitioners. The general theme is that movement- and mind-body-based approaches are among the most worthwhile complementary options, supporting wellbeing alongside medical treatment.",
      sources: [
        {
          label: "Multiple Sclerosis (NCCIH)",
          url: "https://www.nccih.nih.gov/health/multiple-sclerosis",
          publisher: "NIH / National Center for Complementary and Integrative Health",
        },
        {
          label: "Multiple sclerosis — Diagnosis and treatment",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/drc-20350274",
          publisher: "Mayo Clinic",
        },
      ],
      evidence: "supported",
      tags: ["alternative-medicine", "exercise", "yoga", "mindfulness", "mind-body"],
    },
    {
      id: "alt-supplements",
      title: "Supplements: omega-3s, antioxidants, and others",
      summary:
        "Many supplements are marketed for MS — fish oil/omega-3s, antioxidants, alpha-lipoic acid, ginkgo, probiotics, and more. Evidence is mostly weak or inconclusive, and none is proven to modify MS. Some interact with medications or have risks, so disclose all supplements to your care team.",
      detail:
        "Dietary supplements are among the most common complementary products people with MS try, but the evidence rarely supports the claims. Omega-3 fatty acids (fish oil) are popular for their anti-inflammatory reputation, but controlled trials have not shown they reduce MS relapses or disability, though they are reasonable for general cardiovascular health. Antioxidants (vitamins A, C, E, and others) are sometimes promoted to counter oxidative stress in MS, but evidence of benefit is lacking, and because some antioxidants and 'immune-boosting' supplements (such as high-dose echinacea) can stimulate immune activity, they carry a theoretical concern in an immune-mediated disease and could even interact with immunomodulating drugs. Alpha-lipoic acid has shown intriguing early signals on brain atrophy in small studies but is not established. Others — ginkgo biloba (studied for fatigue/cognition with weak results), probiotics and microbiome-targeted supplements (early research), magnesium, and various 'MS formulas' — lack convincing evidence. High-dose biotin specifically failed in trials and interferes with lab tests (see Experimental). The safe approach: correct any genuine deficiencies (such as vitamin D or B12) under guidance, be skeptical of supplements promising to treat or cure MS, watch for interactions and immune effects, avoid megadoses, and tell the care team about everything being taken — 'natural' products are still biologically active.",
      sources: [
        {
          label: "Supplements for Multiple Sclerosis",
          url: "https://www.nationalmssociety.org/managing-ms/living-with-ms/diet-exercise-and-healthy-behaviors/diet-nutrition/vitamin-mineral-and-supplements",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple Sclerosis (NCCIH)",
          url: "https://www.nccih.nih.gov/health/multiple-sclerosis",
          publisher: "NIH / National Center for Complementary and Integrative Health",
        },
      ],
      evidence: "no-convincing-evidence",
      tags: ["alternative-medicine", "supplements", "omega-3", "antioxidants", "interactions"],
    },
    {
      id: "alt-unproven-dangerous",
      title: "Unproven and dangerous treatments to avoid",
      summary:
        "Some MS 'treatments' are not just ineffective but harmful or exploitative: the discredited CCSVI 'liberation' procedure, bee-sting therapy, chelation, unregulated stem-cell-clinic injections, and assorted 'miracle cures'. These waste money, delay real care, and can cause serious injury or death.",
      detail:
        "A frank warning is warranted about treatments that are unproven and, in several cases, dangerous. The CCSVI ('chronic cerebrospinal venous insufficiency') theory held that MS was caused by blocked neck veins treatable with a 'liberation' angioplasty procedure; it attracted enormous attention but was thoroughly investigated and discredited — rigorous studies found no benefit and the procedure caused serious complications, including deaths, so it is not recommended. Bee-venom therapy (deliberate bee stings) has no proven benefit and risks severe allergic reactions. Chelation therapy, hyperbaric oxygen (for which controlled trials showed no MS benefit), 'detox' regimens, and various devices are likewise unsupported. Especially concerning are unregulated 'stem-cell clinics' that sell costly injections with cure claims unsupported by evidence and documented harms (see Research Frontiers) — distinct from legitimate aHSCT and registered trials. The common threads of dangerous offerings are: promises of a cure or dramatic reversal, pressure to pay large out-of-pocket sums, advice to stop proven medications, reliance on testimonials rather than trial evidence, and operation outside mainstream medical oversight. Beyond direct harm, these treatments cause indirect damage by diverting money, hope, and time from effective care, sometimes allowing preventable disability. The protective rule is simple: be skeptical of cures, verify with reputable sources and one's neurologist, and never stop proven therapy for an unproven one.",
      sources: [
        {
          label: "Multiple Sclerosis (NCCIH)",
          url: "https://www.nccih.nih.gov/health/multiple-sclerosis",
          publisher: "NIH / National Center for Complementary and Integrative Health",
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      evidence: "no-convincing-evidence",
      caution:
        "CCSVI 'liberation', bee-venom therapy, chelation, and stem-cell-clinic injections are unproven and can cause serious harm. Never stop proven MS therapy for an unproven treatment.",
      tags: ["alternative-medicine", "ccsvi", "unproven", "dangerous", "cures"],
    },
  ],
});
