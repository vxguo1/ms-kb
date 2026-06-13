import { defineSection } from "./types.js";

/**
 * Treatment: medications — the drug treatment of MS. Two distinct goals:
 * (1) managing acute relapses (corticosteroids, plasma exchange), and (2) the
 * disease-modifying therapies (DMTs) that reduce relapses and new damage over
 * the long term, organized here by class and efficacy — injectables
 * (interferons, glatiramer), orals (fumarates, S1P modulators, teriflunomide,
 * cladribine), and high-efficacy monoclonal antibodies (natalizumab and the
 * anti-CD20 drugs, alemtuzumab), including ocrelizumab for PPMS — plus the
 * early-highly-effective vs. escalation debate and the symptomatic medications.
 *
 * Educational synthesis — not medical advice. Drug choices, dosing, and
 * monitoring belong with a neurologist who knows the person's situation.
 */
export const medications = defineSection({
  id: "medications",
  title: "Treatment: Medications",
  description:
    "The drug treatment of MS: managing acute relapses (steroids, plasma exchange) and the long-term disease-modifying therapies — injectables, orals, and high-efficacy monoclonal antibodies — organized by class, mechanism, and efficacy, with the early-highly-effective vs. escalation debate and the symptomatic medications.",
  entries: [
    {
      id: "med-corticosteroids-relapse",
      title: "Corticosteroids for acute relapses",
      summary:
        "Short courses of high-dose corticosteroids (such as IV or oral methylprednisolone) are the standard treatment for a disabling MS relapse. They reduce inflammation and speed recovery from the attack, but do not change the long-term course or the eventual degree of recovery — and are not for every relapse.",
      detail:
        "When a true relapse causes troublesome or disabling symptoms, a short course of high-dose corticosteroids is the usual treatment. Typically this is methylprednisolone given intravenously or as high-dose oral tablets for three to five days (oral and IV high-dose regimens appear similarly effective). Steroids work by damping the acute inflammation of the relapse, which shortens the attack and hastens recovery. Two caveats are important. First, steroids speed recovery but do not appear to change how complete that recovery ultimately is, nor do they alter the long-term course of MS — they are a rescue treatment, not a disease-modifying one. Second, not every relapse needs steroids: mild sensory relapses often recover on their own, and a pseudo-relapse (driven by infection or heat) should be managed by treating the trigger, not with steroids. Side effects of short courses include insomnia, mood changes, raised blood sugar, stomach upset, and a metallic taste; repeated courses carry risks to bone and other systems, so steroids are used judiciously. Whether to treat a given relapse, and how, is individualized.",
      sources: [
        {
          label: "Relapses, Exacerbations, and Flare-ups",
          url: "https://www.nationalmssociety.org/managing-ms/treating-ms/managing-relapses",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Steroids for MS relapses (methylprednisolone)",
          url: "https://mstrust.org.uk/a-z/steroids-methylprednisolone",
          publisher: "MS Trust (UK)",
        },
      ],
      tags: ["medications", "relapse", "corticosteroids", "methylprednisolone"],
    },
    {
      id: "med-plasma-exchange",
      title: "Plasma exchange (PLEX) for severe relapses",
      summary:
        "For severe relapses that do not respond to steroids, plasma exchange — a procedure that filters antibodies and inflammatory factors out of the blood — can help recovery. It is reserved for serious, steroid-refractory attacks rather than routine relapses.",
      detail:
        "Plasma exchange (plasmapheresis, PLEX) is a second-line option for acute MS relapses that are severe and have not improved with corticosteroids. The procedure removes the liquid part of the blood (plasma), which carries antibodies and other circulating inflammatory mediators, and replaces it with a substitute fluid, over several sessions across one to two weeks. Evidence and guidelines support PLEX for severe, disabling relapses of CNS demyelination that are refractory to high-dose steroids, where it can improve recovery in a meaningful subset of patients; it is also used in related conditions such as NMOSD attacks. Because it is invasive (requiring vascular access) and resource-intensive, PLEX is reserved for serious attacks rather than ordinary relapses, and it treats the acute event without modifying the long-term disease course. The decision to use PLEX is made by specialists weighing the severity of the relapse, the response to steroids, and the individual's situation.",
      sources: [
        {
          label: "Medications for Acute Exacerbations",
          url: "https://www.nationalmssociety.org/article/medications-for-acute-exacerbations",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple sclerosis — Diagnosis and treatment",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/drc-20350274",
          publisher: "Mayo Clinic",
        },
      ],
      tags: ["medications", "relapse", "plasma-exchange", "plex", "refractory"],
    },
    {
      id: "med-dmt-overview",
      title: "Disease-modifying therapies (DMTs): the big picture",
      summary:
        "DMTs are the long-term medications that change the course of MS — reducing relapses, new MRI lesions, and (for many) disability accumulation. More than 20 are approved, grouped as injectables, orals, and infused/monoclonal antibodies, and roughly tiered by how strongly they suppress disease activity.",
      detail:
        "Disease-modifying therapies are the backbone of long-term MS treatment. Unlike steroids (which treat an attack), DMTs work over months and years to suppress the inflammatory activity that drives relapses and new lesions, and many also slow disability accumulation. Since the first interferon was approved in 1993, the field has expanded to more than twenty agents with diverse mechanisms, commonly delivered as self-injections, oral tablets, or intravenous/subcutaneous infusions of monoclonal antibodies. They are loosely ranked by efficacy: 'moderate-efficacy' or 'platform' therapies (interferons, glatiramer acetate, teriflunomide) reduce relapse rates modestly with long safety track records; 'higher-efficacy' therapies (fumarates and S1P modulators sit in a middle-to-high range; the anti-CD20 antibodies, natalizumab, alemtuzumab, and cladribine are generally the most potent) reduce relapses and new lesions much more, at the cost of greater monitoring and, for some, more serious risks. DMTs are most effective against the relapsing, inflammatory component and less effective against established progression; most are indicated for relapsing forms, with ocrelizumab also approved for primary progressive MS and siponimod for active secondary progressive MS. Choosing among them weighs efficacy, safety, route and frequency, monitoring needs, family-planning plans, and patient preference, and the choice is revisited over time based on how the disease responds.",
      sources: [
        {
          label: "Disease-Modifying Therapies for MS",
          url: "https://www.nationalmssociety.org/managing-ms/treating-ms/disease-modifying-therapies",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Disease Modifying Therapies (DMTs) for MS",
          url: "https://www.mssociety.org.uk/living-with-ms/treatments-and-therapies/disease-modifying-therapies",
          publisher: "MS Society (UK)",
        },
      ],
      tags: ["medications", "dmt", "efficacy-tiers", "overview"],
    },
    {
      id: "med-injectables",
      title: "Injectable DMTs: interferons and glatiramer acetate",
      summary:
        "The original DMTs — beta interferons and glatiramer acetate — are self-injected, moderately effective, and notably safe over decades of use. They reduce relapse rates by roughly a third and remain reasonable options, especially when safety and a long track record are priorities.",
      detail:
        "The first generation of DMTs, still in use, are injectable immunomodulators. Beta interferons (interferon beta-1a and beta-1b, in various formulations including a longer-acting pegylated version) are naturally occurring immune signaling proteins that, given by injection, shift immune activity away from the inflammatory pattern of MS; they reduce relapse rates by roughly 30% and lower new MRI lesions. Common side effects are injection-site reactions and flu-like symptoms after dosing (which often wane), and they require periodic blood tests for liver and blood counts. Glatiramer acetate is a synthetic mixture of peptides thought to act as a decoy and to promote regulatory immune responses; it has similar moderate efficacy, with injection-site reactions (and occasional harmless post-injection flushing) as the main issues and no routine blood monitoring. Both classes have decades of reassuring safety data, are generally considered safe to use around pregnancy compared with many newer drugs, and do not carry the serious risks of some high-efficacy agents. Their main limitation is that their efficacy is moderate, so for people with more active disease, higher-efficacy options are often preferred.",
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
      tags: ["medications", "dmt", "interferon", "glatiramer", "injectable"],
    },
    {
      id: "med-fumarates",
      title: "Oral DMTs: fumarates",
      summary:
        "Fumarates (dimethyl fumarate, diroximel fumarate, and monomethyl fumarate) are oral DMTs of moderate-to-good efficacy. They are widely used, with gastrointestinal upset and flushing as common early side effects, and require monitoring of blood counts because of a small risk of low lymphocytes (and rarely PML).",
      detail:
        "The fumarates are among the most prescribed oral DMTs. Dimethyl fumarate, and the better-tolerated reformulations diroximel fumarate and monomethyl fumarate, activate an antioxidant and anti-inflammatory cellular pathway (the Nrf2 pathway) and modulate immune-cell function. Efficacy is moderate-to-good — better than the older injectables for relapse reduction in trials — with the convenience of an oral drug. The most common side effects are gastrointestinal (nausea, diarrhea, cramping) and flushing, especially in the first weeks; taking the drug with food and (for flushing) aspirin can help, and diroximel fumarate was designed to cause less GI upset. The key monitoring concern is a drop in lymphocyte count (lymphopenia); persistently low counts raise the small risk of progressive multifocal leukoencephalopathy (PML), a serious brain infection, so blood counts are checked regularly and the drug adjusted or stopped if lymphocytes fall too low. Liver tests are also monitored. Fumarates illustrate the middle of the efficacy/safety spectrum: more effective than platform injectables, with manageable but real monitoring needs.",
      sources: [
        {
          label: "Disease-Modifying Therapies for MS",
          url: "https://www.nationalmssociety.org/managing-ms/treating-ms/disease-modifying-therapies",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Disease Modifying Therapies (DMTs) for MS",
          url: "https://www.mssociety.org.uk/living-with-ms/treatments-and-therapies/disease-modifying-therapies",
          publisher: "MS Society (UK)",
        },
      ],
      tags: ["medications", "dmt", "fumarate", "dimethyl-fumarate", "oral"],
    },
    {
      id: "med-s1p-modulators",
      title: "Oral DMTs: S1P receptor modulators",
      summary:
        "S1P modulators (fingolimod, siponimod, ozanimod, ponesimod) are oral drugs that trap immune cells in lymph nodes, keeping them out of the CNS. They are effective for relapsing MS, and siponimod is approved for active secondary progressive MS. They require first-dose heart monitoring for some, and other safety checks.",
      detail:
        "Sphingosine-1-phosphate (S1P) receptor modulators are oral DMTs that work by sequestering lymphocytes in the lymph nodes, reducing the number of immune cells that can enter the CNS. Fingolimod was the first oral DMT (2010); siponimod, ozanimod, and ponesimod are more selective successors. Efficacy is in the moderate-to-high range for relapsing MS, and siponimod additionally showed benefit on disability in the EXPAND trial and is approved for active secondary progressive MS. Because S1P receptors are also present in the heart, the first dose of some of these drugs can slow the heart rate, so first-dose cardiac monitoring is required for certain agents (the more selective newer ones less so). Other considerations include a small risk of macular edema (an eye check is advised), elevated liver enzymes, raised blood pressure, increased infection risk (including reactivation of varicella — vaccination status is checked beforehand), and a notable risk of disease rebound if the drug is stopped abruptly. They are generally avoided in pregnancy. As a class, S1P modulators offer oral convenience with solid efficacy, balanced against specific monitoring needs.",
      sources: [
        {
          label: "Siponimod versus placebo in secondary progressive multiple sclerosis (EXPAND)",
          url: "https://pubmed.ncbi.nlm.nih.gov/29576505/",
          publisher: "PubMed / NIH (The Lancet, Kappos et al.)",
          year: 2018,
        },
        {
          label: "Disease-Modifying Therapies for MS",
          url: "https://www.nationalmssociety.org/managing-ms/treating-ms/disease-modifying-therapies",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      tags: ["medications", "dmt", "s1p", "fingolimod", "siponimod", "oral"],
    },
    {
      id: "med-teriflunomide-cladribine",
      title: "Oral DMTs: teriflunomide and cladribine",
      summary:
        "Teriflunomide is a once-daily oral DMT of moderate efficacy that curbs rapidly dividing immune cells; it is effective but must be avoided in pregnancy (it can harm a fetus). Oral cladribine is a high-efficacy 'immune reconstitution' therapy given as short courses over two years, with lasting effect.",
      detail:
        "Two oral DMTs work by reducing or resetting immune-cell populations. Teriflunomide blocks an enzyme needed for rapidly dividing lymphocytes to proliferate, lowering the pool of activated immune cells. It is a convenient once-daily tablet of moderate efficacy (broadly similar to interferons), with side effects including hair thinning, diarrhea, and raised liver enzymes (which are monitored). Its major caution is reproductive: teriflunomide is teratogenic (can cause birth defects) and persists in the body for a long time, so reliable contraception is required and an accelerated elimination procedure is used if pregnancy is planned or occurs. Cladribine, taken orally in two short treatment weeks per year for two years, is a 'selective immune reconstitution therapy': it depletes lymphocytes (especially B and T cells), after which the immune system slowly repopulates, producing durable disease control that can last years beyond the dosing. Its efficacy is high. Monitoring addresses low blood counts and infection risk, including screening for infections beforehand, and it too is avoided in pregnancy. These drugs broaden the oral options across the efficacy spectrum, from moderate (teriflunomide) to high (cladribine).",
      sources: [
        {
          label: "Disease-Modifying Therapies for MS",
          url: "https://www.nationalmssociety.org/managing-ms/treating-ms/disease-modifying-therapies",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Disease Modifying Therapies (DMTs) for MS",
          url: "https://www.mssociety.org.uk/living-with-ms/treatments-and-therapies/disease-modifying-therapies",
          publisher: "MS Society (UK)",
        },
      ],
      tags: ["medications", "dmt", "teriflunomide", "cladribine", "oral"],
    },
    {
      id: "med-natalizumab",
      title: "Natalizumab and the PML/JCV risk",
      summary:
        "Natalizumab is a highly effective infused antibody that blocks immune cells from entering the brain. Its great limitation is the risk of PML, a serious brain infection caused by JC virus. That risk is now managed by testing for JCV antibodies, so the drug is used most safely in JCV-negative people.",
      detail:
        "Natalizumab is a monoclonal antibody, given by infusion (or now subcutaneously) about every four weeks, that blocks the α4-integrin adhesion molecule, preventing immune cells from crossing the blood–brain barrier into the CNS. It is one of the most effective DMTs for relapsing MS, dramatically reducing relapses and new lesions. Its defining risk is progressive multifocal leukoencephalopathy (PML) — a rare but often devastating brain infection caused by reactivation of the common JC virus (JCV) when CNS immune surveillance is suppressed. The risk of PML is now stratified using three factors: whether the person carries anti-JCV antibodies (and the antibody 'index' level), prior use of other immunosuppressants, and duration of natalizumab treatment. People who are JCV-antibody negative have a very low risk (on the order of 1 in 10,000), while the risk rises substantially with a high JCV index, prior immunosuppression, and longer treatment (beyond ~2 years). Management therefore includes testing JCV serology before and during treatment, periodic MRI surveillance for early PML, and considering extended dosing intervals or switching therapy in higher-risk situations. Stopping natalizumab can lead to a rebound of disease activity, which must be planned for. Used thoughtfully, especially in JCV-negative individuals, natalizumab is a powerful and well-tolerated therapy.",
      sources: [
        {
          label: "Risk of Natalizumab-Associated Progressive Multifocal Leukoencephalopathy",
          url: "https://www.nejm.org/doi/full/10.1056/NEJMoa1107829",
          publisher: "New England Journal of Medicine (Bloomgren et al.)",
          year: 2012,
        },
        {
          label:
            "Risk of natalizumab-associated PML in patients with MS: a retrospective analysis of data from four clinical studies (abstract)",
          url: "https://pubmed.ncbi.nlm.nih.gov/28969984/",
          publisher: "PubMed / NIH (The Lancet Neurology)",
          year: 2017,
        },
      ],
      evidence: "established",
      caution:
        "PML is a serious, sometimes fatal risk. JCV antibody status, prior immunosuppression, and treatment duration guide risk; monitoring decisions belong with a neurologist.",
      tags: ["medications", "dmt", "natalizumab", "pml", "jcv", "high-efficacy"],
    },
    {
      id: "med-anti-cd20",
      title: "Anti-CD20 monoclonal antibodies",
      summary:
        "Anti-CD20 antibodies (ocrelizumab, ofatumumab, ublituximab, and off-label rituximab) deplete B cells and are among the most effective MS therapies. Ocrelizumab is also the first drug approved for primary progressive MS. Main risks are infusion/injection reactions, infections, and lowered antibody levels over time.",
      detail:
        "The success of B-cell-depleting therapy has been one of the biggest advances in MS. These monoclonal antibodies target CD20, a marker on B cells, removing them from circulation. Ocrelizumab (IV every six months) is highly effective for relapsing MS — in the OPERA trials it outperformed interferon beta-1a on relapses, MRI lesions, and disability — and, importantly, became the first therapy proven to slow progression in primary progressive MS in the ORATORIO trial, for which it is approved. Ofatumumab is a subcutaneous self-injection given monthly; ublituximab is an infusion; and rituximab, though not formally approved for MS, is widely used off-label with similar biology. As a class, anti-CD20 drugs are potent and generally well tolerated, with the main issues being infusion or injection reactions (mostly early and manageable), an increased risk of infections, and a gradual fall in immunoglobulin levels with prolonged use (which is monitored). They modestly blunt vaccine responses, so vaccinations are ideally timed and updated beforehand, and hepatitis B screening is done before starting. Their strong efficacy, convenient dosing, and relatively favorable safety have made anti-CD20 therapies a cornerstone of modern MS treatment, including as a common 'early highly effective' choice.",
      sources: [
        {
          label: "Ocrelizumab versus Interferon Beta-1a in Relapsing Multiple Sclerosis (OPERA I and II)",
          url: "https://www.nejm.org/doi/full/10.1056/NEJMoa1601277",
          publisher: "New England Journal of Medicine (Hauser et al.)",
          year: 2017,
        },
        {
          label: "Ocrelizumab versus Placebo in Primary Progressive Multiple Sclerosis (ORATORIO)",
          url: "https://www.nejm.org/doi/full/10.1056/nejmoa1606468",
          publisher: "New England Journal of Medicine (Montalban et al.)",
          year: 2017,
        },
      ],
      evidence: "established",
      tags: ["medications", "dmt", "anti-cd20", "ocrelizumab", "ofatumumab", "ppms", "high-efficacy"],
    },
    {
      id: "med-alemtuzumab",
      title: "Alemtuzumab — potent but higher-risk",
      summary:
        "Alemtuzumab is a very effective anti-CD52 antibody given as short annual courses that deplete and 'reset' the immune system. Its efficacy is high, but it carries significant risks — secondary autoimmune diseases (especially thyroid), serious infusion reactions, and rare strokes — so it is usually reserved for highly active MS with close monitoring.",
      detail:
        "Alemtuzumab is a monoclonal antibody against CD52, present on T and B lymphocytes, given as two short intravenous courses a year apart (with further courses only if needed). It produces profound immune depletion followed by reconstitution, yielding high efficacy in relapsing MS that can persist for years after the limited dosing. However, its risk profile is substantial and has moved it down the treatment ladder for most patients. The signature risk is secondary autoimmunity arising during immune reconstitution — most commonly thyroid disease (Graves' or hypothyroidism), but also immune thrombocytopenia (ITP) and autoimmune kidney disease — which can appear years later and requires monthly blood and urine monitoring for at least four years after the last dose. Other risks include serious infusion reactions, a rare association with stroke and arterial dissection around the time of infusion, and infections. Because of these hazards, regulators have restricted alemtuzumab to highly active relapsing MS, often after inadequate response to other therapies, and it is used only where careful long-term monitoring can be guaranteed. It exemplifies the trade-off at the top of the efficacy spectrum: powerful disease control balanced against serious, sometimes delayed risks.",
      sources: [
        {
          label: "Disease-Modifying Therapies for MS",
          url: "https://www.nationalmssociety.org/managing-ms/treating-ms/disease-modifying-therapies",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Disease Modifying Therapies (DMTs) for MS",
          url: "https://www.mssociety.org.uk/living-with-ms/treatments-and-therapies/disease-modifying-therapies",
          publisher: "MS Society (UK)",
        },
      ],
      evidence: "established",
      caution:
        "Carries risks of delayed secondary autoimmune disease, serious infusion reactions, and rare stroke; requires years of monthly monitoring after dosing.",
      tags: ["medications", "dmt", "alemtuzumab", "anti-cd52", "high-efficacy", "autoimmunity"],
    },
    {
      id: "med-early-vs-escalation",
      title: "Early highly effective treatment vs. escalation",
      summary:
        "A central debate in MS care is how aggressively to start: 'escalation' begins with safer, moderate drugs and steps up if disease breaks through, while 'early highly effective treatment' starts with a potent drug up front. Evidence increasingly favors treating early and effectively to prevent irreversible damage.",
      detail:
        "How to sequence DMTs is one of the most consequential decisions in MS, and two philosophies have competed. The traditional escalation approach starts with a moderate-efficacy, very safe drug and escalates to higher-efficacy therapy only if relapses or new MRI lesions show the disease is not controlled — minimizing exposure to the risks of potent drugs, at the cost of allowing some breakthrough activity. The early highly effective treatment (EHT, or 'flipping the pyramid') approach starts with a high-efficacy drug from the outset, accepting greater monitoring and some added risk in exchange for maximal early suppression of inflammation. The rationale for EHT is that much irreversible axonal damage occurs early and silently, that relapses incompletely recovered leave permanent deficits, and that 'time is brain' — so preventing activity from the start may preserve more function long-term. A growing body of observational data and recent randomized trials suggests that starting with higher-efficacy therapy leads to better disability outcomes than starting low and escalating. The field has correspondingly shifted toward earlier use of high-efficacy DMTs, especially for people with active or prognostically worrisome disease, though the choice remains individualized — balancing disease activity, risk tolerance, family planning, and monitoring capacity. Shared decision-making between patient and neurologist is essential.",
      sources: [
        {
          label: "Disease-Modifying Therapies for MS",
          url: "https://www.nationalmssociety.org/managing-ms/treating-ms/disease-modifying-therapies",
          publisher: "National Multiple Sclerosis Society",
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
      tags: ["medications", "treatment-strategy", "early-treatment", "escalation"],
    },
    {
      id: "med-symptomatic",
      title: "Symptomatic medications",
      summary:
        "Beyond DMTs, many MS symptoms have their own drug treatments: medications for fatigue, spasticity (baclofen, tizanidine, botulinum toxin, cannabinoids), bladder problems, neuropathic pain, depression, tremor, and more. These do not change the disease but can substantially improve daily life.",
      detail:
        "Symptomatic medications target specific problems rather than the underlying disease, and they are a large part of day-to-day MS care. For spasticity, oral muscle relaxants such as baclofen and tizanidine are first-line, with gabapentin, botulinum toxin injections for focal spasticity, the cannabinoid spray nabiximols (in some countries), and intrathecal baclofen pumps for severe cases. For neuropathic pain, agents such as gabapentin, pregabalin, amitriptyline, duloxetine, and (for trigeminal neuralgia) carbamazepine are used. Bladder symptoms are treated with anticholinergic or beta-3 agonist medications for overactivity, intermittent catheterization for incomplete emptying, and botulinum toxin injected into the bladder for refractory overactivity. Fatigue is sometimes treated with medications such as amantadine, modafinil, or others, though the evidence for these is modest and non-drug strategies matter more. Depression and anxiety are treated with antidepressants and psychotherapy; pseudobulbar affect has specific treatments. Tremor, sexual dysfunction (including PDE5 inhibitors for erectile dysfunction), constipation, and sleep problems each have their own approaches. The guiding principle is that symptom management is individualized, often combines drug and non-drug measures, and can meaningfully improve quality of life even when the disease itself is stable.",
      sources: [
        {
          label: "Multiple sclerosis — Diagnosis and treatment",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/drc-20350274",
          publisher: "Mayo Clinic",
        },
        {
          label: "MS Symptoms",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/ms-symptoms",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      tags: ["medications", "symptomatic", "spasticity", "baclofen", "bladder", "pain"],
    },
    {
      id: "med-dalfampridine-walking",
      title: "Dalfampridine (fampridine) for walking",
      summary:
        "Dalfampridine (also called fampridine; brand Ampyra/Fampyra) is an oral drug that improves walking speed in some people with MS by enhancing conduction in damaged nerves. It is a symptomatic treatment, not a DMT, and works in roughly a third of those who try it.",
      detail:
        "Dalfampridine — known as fampridine outside the US (brands Ampyra and Fampyra) — is a sustained-release potassium-channel blocker, taken twice daily, that improves nerve conduction along demyelinated axons, thereby helping signals get through. Its specific, approved use is to improve walking in adults with MS: in trials, a meaningful subset of patients (roughly a third, versus under 10% on placebo) walked faster on the drug, and 'responders' are typically identified by a measurable improvement in walking speed over a trial period, continuing the drug only if it helps. It is purely symptomatic — it does not slow MS or affect the disease course — and its benefit is on walking, not other symptoms. The main safety concern is a dose-related risk of seizures, so it is avoided in people with a history of seizures or significant kidney impairment (the drug is cleared by the kidneys), and the dose must not be exceeded. Other side effects include dizziness, insomnia, headache, nausea, and urinary tract infections. Dalfampridine illustrates a different therapeutic strategy in MS — improving the function of surviving but damaged nerves, rather than suppressing the immune attack.",
      sources: [
        {
          label: "Use of Dalfampridine (Ampyra) Fact Sheet",
          url: "https://my.clevelandclinic.org/departments/neurological/depts/multiple-sclerosis/ms-approaches/use-of-dalfampridine",
          publisher: "Cleveland Clinic",
        },
        {
          label: "Ampyra (dalfampridine) Information",
          url: "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/ampyra-dalfampridine-information",
          publisher: "US Food and Drug Administration (FDA)",
        },
      ],
      tags: ["medications", "symptomatic", "dalfampridine", "fampridine", "walking"],
    },
  ],
});
