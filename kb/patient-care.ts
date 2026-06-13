import { defineSection } from "./types.js";

/**
 * Patient care & living well with MS — the practical and human side of living
 * with a relapsing, uncertain disease. Covers coping with unpredictability,
 * active self-management, general wellness and comorbidity care, pregnancy and
 * family planning (MS often improves in pregnancy), bladder/bowel self-care,
 * mobility aids and fall prevention, work and disability, palliative care in
 * advanced MS, and verified support organizations and helplines.
 *
 * Educational synthesis — not medical advice.
 */
export const patientCare = defineSection({
  id: "patient-care",
  title: "Patient Care & Living Well",
  description:
    "Living well with a relapsing, uncertain disease: coping with unpredictability, active self-management, general wellness and comorbidity care, pregnancy and family planning, bladder/bowel self-care, mobility aids and fall prevention, work and disability, palliative care in advanced MS, and verified support organizations.",
  entries: [
    {
      id: "pc-living-with-uncertainty",
      title: "Coping with a relapsing, uncertain disease",
      summary:
        "The unpredictability of MS — not knowing if or when a relapse will come, or how the disease will progress — is one of its hardest aspects. Coping strategies, good information, peer support, mental-health care, and focusing on what is controllable help people live fully despite the uncertainty.",
      detail:
        "For many people, the uncertainty of MS is as challenging as its symptoms: relapses can arrive without warning, recovery is variable, and the long-term course cannot be predicted for an individual at diagnosis. This uncertainty can fuel anxiety, hypervigilance about every twinge, and difficulty planning for the future. Several things help people regain a sense of agency. Accurate information reduces catastrophizing — for example, knowing that most people with MS do not become severely disabled, that prognosis has improved markedly with modern treatment, and that a heat-related dip is not the disease worsening. Focusing energy on what is controllable — taking effective treatment, healthy lifestyle, managing symptoms, attending follow-up — is more sustainable than trying to control the uncontrollable. Psychological tools (cognitive-behavioral therapy, mindfulness, acceptance-based approaches) have evidence for reducing MS-related distress. Peer support — connecting with others who understand — combats isolation and offers practical wisdom. Treating depression and anxiety, maintaining valued activities and relationships, and planning flexibly (hoping for the best while preparing for possible changes) all support resilience. Living well with MS is less about certainty than about adapting, and many people do so successfully over decades.",
      sources: [
        {
          label: "Multiple Sclerosis (MS): Symptoms & Treatment",
          url: "https://my.clevelandclinic.org/health/diseases/17248-multiple-sclerosis",
          publisher: "Cleveland Clinic",
        },
        {
          label: "Get Support: MS Support Resources",
          url: "https://www.nationalmssociety.org/resources/get-support",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      tags: ["patient-care", "coping", "uncertainty", "resilience", "mental-health"],
    },
    {
      id: "pc-self-management",
      title: "Being an active partner in your care",
      summary:
        "People who engage actively in managing their MS — learning about it, tracking symptoms, preparing for appointments, taking treatment consistently, and speaking up — tend to do better. Self-management complements the care team rather than replacing it.",
      detail:
        "MS is a long-term condition managed largely between appointments, so active self-management makes a real difference. This includes learning about one's own MS from reputable sources; taking disease-modifying and symptomatic treatments consistently and reporting side effects rather than quietly stopping; tracking symptoms, relapses, and how treatments are working (a simple log of changes, questions, and patterns is invaluable at visits); and preparing for appointments by writing down questions and the most important issues in advance, since limited time and 'white-coat' forgetfulness can otherwise crowd them out. Equally important is communicating openly with the care team — including about 'embarrassing' symptoms (bladder, sexual, cognitive, mood) that are common, treatable, and easy to leave unmentioned — and being an informed participant in decisions, such as choosing among DMTs. Attending to general health (see wellness), keeping vaccinations and screenings up to date, and knowing when to seek help (for a suspected relapse, infection, or medication problem) round out the role. Self-management is not about going it alone or replacing professional care; it is about partnering with the team so that care fits the person's real life, priorities, and values.",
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
      tags: ["patient-care", "self-management", "appointments", "adherence", "communication"],
    },
    {
      id: "pc-wellness-comorbidity",
      title: "General wellness and managing other health conditions",
      summary:
        "Overall health strongly influences how people fare with MS. Not smoking, staying physically active, a balanced diet, healthy weight, adequate vitamin D, good vaccination, and actively managing other conditions (like high blood pressure, diabetes, and depression) all support better MS outcomes.",
      detail:
        "Beyond MS-specific treatment, general health and the management of coexisting conditions (comorbidities) have a measurable impact on MS outcomes, and are an important, empowering area of self-care. Several 'wellness' factors matter: not smoking (smoking worsens MS progression, and quitting helps); regular physical activity and exercise (now firmly evidence-based for fatigue, mobility, mood, and fitness); a balanced, generally heart-healthy diet and maintaining a healthy weight; and ensuring adequate vitamin D (correcting deficiency is sensible, though megadosing is not a proven treatment). Vaccinations are important — infections can trigger pseudo-relapses and some DMTs increase infection risk — and are ideally planned around therapy (live vaccines may be contraindicated with certain drugs), so vaccination should be discussed with the care team. Critically, common comorbidities such as high blood pressure, diabetes, high cholesterol, obesity, and depression are associated with worse MS outcomes (faster disability, more brain changes) and are themselves treatable; actively managing them is part of good MS care. Sleep, stress management, moderating alcohol, and routine health screenings all contribute. The overarching message is that tending to whole-person health is not separate from MS care — it meaningfully supports it.",
      sources: [
        {
          label: "Multiple Sclerosis (MS): Symptoms & Treatment",
          url: "https://my.clevelandclinic.org/health/diseases/17248-multiple-sclerosis",
          publisher: "Cleveland Clinic",
        },
        {
          label: "Multiple sclerosis",
          url: "https://www.nhs.uk/conditions/multiple-sclerosis/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["patient-care", "wellness", "comorbidity", "lifestyle", "vaccination"],
    },
    {
      id: "pc-pregnancy-family-planning",
      title: "Pregnancy, family planning, and DMTs",
      summary:
        "MS does not prevent pregnancy and does not generally harm the baby, and relapses typically decrease during pregnancy — especially the third trimester — then rebound temporarily afterward. Planning ahead matters mainly because several DMTs must be timed or changed around conception, pregnancy, and breastfeeding.",
      detail:
        "MS most often affects women in their reproductive years, so pregnancy and family planning are central concerns — and the news is largely reassuring. MS does not impair fertility, is not inherited in a simple way (a child's risk is only a few percent), and does not generally worsen pregnancy or fetal outcomes. Strikingly, MS relapse rates typically fall during pregnancy, especially in the third trimester — a natural immunomodulatory effect demonstrated in the landmark PRIMS study — followed by a temporary increase in relapses in the first few months postpartum, after which the rate returns to baseline. Pregnancy does not appear to worsen long-term disability. The main reason planning matters is medication: disease-modifying therapies vary widely in pregnancy safety, and several must be stopped or switched before conception (some, like teriflunomide, require active elimination; others carry rebound risk if stopped abruptly), while a few may be used closer to or during pregnancy under specialist guidance. Decisions about whether and when to pause or continue a DMT, manage relapses in pregnancy (steroids can be used if needed), and approach breastfeeding (some DMTs are considered compatible) are individualized and should be planned in advance with the neurologist. Men with MS planning a family also occasionally need to consider drug timing. Pre-pregnancy counseling helps couples plan confidently.",
      sources: [
        {
          label: "Family Planning & Pregnancy with MS",
          url: "https://www.nationalmssociety.org/managing-ms/living-with-ms/diet-exercise-and-healthy-behaviors/pregnancy",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Rate of Pregnancy-Related Relapse in Multiple Sclerosis (PRIMS)",
          url: "https://www.nejm.org/doi/full/10.1056/NEJM199807303390501",
          publisher: "New England Journal of Medicine (Confavreux et al.)",
          year: 1998,
        },
      ],
      tags: ["patient-care", "pregnancy", "family-planning", "dmt", "prims"],
    },
    {
      id: "pc-bladder-bowel-care",
      title: "Bladder and bowel self-care",
      summary:
        "Bladder and bowel symptoms are common, treatable, and very responsive to self-management combined with medical care. Practical strategies — fluid and fiber habits, timed routines, pelvic-floor exercises, and prompt treatment of urinary infections — substantially improve comfort, confidence, and independence.",
      detail:
        "Because bladder and bowel symptoms are common in MS and strongly affect daily confidence and quality of life, self-care here is especially worthwhile — and these are among the most treatable MS problems. For the bladder, helpful measures include sensible fluid management (staying well hydrated but timing fluids to reduce nighttime trips, and limiting bladder irritants like caffeine), bladder-training and timed-voiding routines, pelvic-floor muscle exercises, and, when needed, medications for overactivity or intermittent self-catheterization for incomplete emptying — taught by a continence specialist. Prompt recognition and treatment of urinary tract infections is important both for comfort and because infections commonly trigger pseudo-relapses. For the bowel, constipation (the most frequent issue) responds to adequate fiber and fluids, regular physical activity, a consistent toileting routine (using the natural post-meal reflex), and, if needed, laxatives or a structured bowel program; urgency or incontinence has its own strategies. Skin care and planning (knowing toilet locations, carrying supplies) support confidence outside the home. Because these symptoms are private and easily left unmentioned, raising them with the care team is the key step — effective help is available, and good bladder and bowel management protects independence, sleep, skin health, and social life.",
      sources: [
        {
          label: "MS Symptoms",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/ms-symptoms",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple sclerosis",
          url: "https://www.nhs.uk/conditions/multiple-sclerosis/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["patient-care", "bladder", "bowel", "continence", "self-care"],
    },
    {
      id: "pc-mobility-aids-falls",
      title: "Mobility aids and fall prevention",
      summary:
        "Using a cane, walker, brace, or wheelchair is a tool for independence and energy, not a sign of defeat. The right aids, chosen with a therapist, plus home-safety measures and balance work, reduce falls and fatigue and help people stay active and engaged.",
      detail:
        "Mobility aids and fall prevention are practical pillars of living well with MS as walking and balance change. A common emotional hurdle is the perception that using a cane, walking poles, an ankle-foot orthosis (for foot drop), a walker, or a wheelchair or scooter means 'giving up' — but the opposite is usually true: the right aid conserves energy, reduces fall risk, relieves fatigue, and enables people to do more, more safely, and to keep participating in life. Aids are best selected and fitted with a physical or occupational therapist, who matches the device to the person's specific deficits and goals and trains safe use; needs may also vary by day or situation (for example a scooter for long distances while still walking at home). Fall prevention is a parallel priority because falls are common and can cause serious injury: measures include balance and strength training, treating contributing symptoms (spasticity, weakness, sensory loss, dizziness, low vision), reviewing medications that cause dizziness, good footwear, adequate lighting, and home modifications (removing trip hazards and loose rugs, adding grab bars and handrails, arranging furniture for support). Addressing fear of falling, which itself reduces activity and worsens deconditioning, is part of the picture. Embracing aids and safety strategies as enablers of independence — rather than resisting them — tends to improve both safety and quality of life.",
      sources: [
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
        {
          label: "MS Symptoms",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/ms-symptoms",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      tags: ["patient-care", "mobility-aids", "falls", "independence", "home-safety"],
    },
    {
      id: "pc-work-disability",
      title: "Work, disability, and rights",
      summary:
        "Many people with MS keep working for years, sometimes with accommodations. Understanding workplace rights, requesting reasonable adjustments, deciding what to disclose and when, and knowing about disability benefits all help people stay employed as long as they wish and plan for changes.",
      detail:
        "Work is important for income, identity, and routine, and many people with MS remain employed for years after diagnosis — yet MS symptoms (fatigue, cognition, mobility, heat sensitivity, bladder urgency, relapses) can create challenges, so understanding work and disability is valuable. Reasonable accommodations often make the difference: flexible or reduced hours, rest breaks, remote or hybrid work, a cooler workspace, ergonomic or assistive equipment, proximity to a restroom, and cognitive aids. In many countries, people with MS are protected by disability-discrimination law (such as the Americans with Disabilities Act in the US or the Equality Act in the UK), which can entitle them to such adjustments. Disclosure is a personal decision — whether, when, and to whom to tell an employer about MS — balancing the protections that disclosure can unlock against privacy and concerns about bias; it does not have to be all-or-nothing or immediate. Vocational rehabilitation services can help people stay in or change work. When working becomes too difficult, understanding disability benefits and insurance, and planning the transition, matters. Social workers and MS organizations offer guidance on rights, accommodations, and benefits. The goal is to help people work as long as they want to and are able, and to navigate changes with support rather than alone.",
      sources: [
        {
          label: "Get Support: MS Support Resources",
          url: "https://www.nationalmssociety.org/resources/get-support",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple sclerosis",
          url: "https://www.nhs.uk/conditions/multiple-sclerosis/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["patient-care", "work", "employment", "disability-rights", "accommodations"],
    },
    {
      id: "pc-palliative-advanced",
      title: "Palliative care and advanced MS",
      summary:
        "Palliative care — specialized support focused on comfort, symptom relief, and quality of life — is valuable in advanced MS and can run alongside ongoing treatment. Together with advance care planning, it helps ensure care matches the person's wishes through the most difficult stages.",
      detail:
        "For the minority of people who reach advanced MS with significant disability, palliative care and advance planning become important, and both are often misunderstood. Palliative care is specialized support aimed at relieving symptoms and stress and improving quality of life for people with serious illness; it is not the same as end-of-life care and can be provided alongside disease-modifying and rehabilitative treatment, not only at the very end. In advanced MS it helps with complex symptom control (pain, spasticity, bladder and bowel issues, swallowing, breathing, and emotional distress), coordination of care, and support for the person and family. Advance care planning — discussing and documenting one's values and wishes for future care while able to do so — is especially valuable given that advanced MS can affect cognition and communication; it may include an advance directive or living will, appointing a healthcare proxy or power of attorney, and recording preferences about interventions such as feeding tubes, hospitalization, and resuscitation. These conversations keep decisions in the person's own hands and relieve families of guessing. Hospice care, focused on comfort, is appropriate in the final stage. Approached early and revisited as wishes evolve, palliative care and planning are about living as well and as much in line with one's values as possible, not about giving up.",
      sources: [
        {
          label: "Get Support: MS Support Resources",
          url: "https://www.nationalmssociety.org/resources/get-support",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple sclerosis",
          url: "https://www.nhs.uk/conditions/multiple-sclerosis/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["patient-care", "palliative-care", "advanced-ms", "advance-care-planning"],
    },
    {
      id: "pc-organizations-helplines",
      title: "Verified support organizations and helplines",
      summary:
        "Reputable MS organizations offer free, reliable information, helplines, and support. In the US, the National MS Society (1-800-344-4867) and the Multiple Sclerosis Association of America (1-800-532-7667); in the UK, the MS Society and MS Trust; globally, the MS International Federation.",
      detail:
        "Connecting with established MS organizations is one of the most practical steps for people with MS and their families: they provide free, evidence-based information, navigation help, emotional support, and community, and can point to local services. In the United States, the National Multiple Sclerosis Society offers an information and support helpline at 1-800-344-4867 (1-800-FIGHT-MS) and extensive resources at nationalmssociety.org, and the Multiple Sclerosis Association of America (MSAA) provides a helpline at 1-800-532-7667 along with programs and equipment assistance. In the United Kingdom, the MS Society (mssociety.org.uk) and the MS Trust (mstrust.org.uk) offer helplines and trusted information. Internationally, the Multiple Sclerosis International Federation (MSIF, msif.org) connects national MS societies worldwide and publishes the Atlas of MS. These organizations are reputable sources of educational material, support groups (in person and online), and guidance on benefits, work, and daily living. They are also a useful counterweight to the misinformation and unproven 'cures' that circulate online. (Phone numbers and services can change over time; the organizations' websites have current contact details.)",
      sources: [
        {
          label: "Get Support: MS Support Resources",
          url: "https://www.nationalmssociety.org/resources/get-support",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "National Multiple Sclerosis Society (organization profile, includes helpline)",
          url: "https://rarediseases.org/organizations/national-multiple-sclerosis-society/",
          publisher: "NORD (National Organization for Rare Disorders)",
        },
      ],
      tags: ["patient-care", "organizations", "helpline", "support", "resources"],
    },
  ],
});
