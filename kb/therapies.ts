import { defineSection } from "./types.js";

/**
 * Therapy & rehabilitation — the non-drug, hands-on side of MS care. Covers the
 * multidisciplinary team model, physical therapy, the now-strong evidence for
 * exercise, occupational therapy and energy conservation, structured fatigue
 * management, cognitive rehabilitation, speech and swallowing therapy, heat
 * management, and psychological / mental-health care. These approaches do not
 * change the disease but are central to function, safety, and quality of life.
 *
 * Educational synthesis — not medical advice.
 */
export const therapies = defineSection({
  id: "therapies",
  title: "Therapy & Rehabilitation",
  description:
    "The non-drug side of MS care: the multidisciplinary team, physical therapy, exercise (now evidence-backed), occupational therapy and energy conservation, fatigue management, cognitive rehabilitation, speech and swallowing therapy, heat management, and psychological support.",
  entries: [
    {
      id: "ther-multidisciplinary",
      title: "The multidisciplinary MS team",
      summary:
        "Good MS care is team care. Alongside the neurologist, people benefit from MS nurses, physical and occupational therapists, speech and swallowing therapists, psychologists, continence and rehabilitation specialists, dietitians, and social workers — coordinated to address the disease's many dimensions.",
      detail:
        "Because MS affects so many systems — movement, vision, bladder, cognition, mood, speech, and more — comprehensive care draws on a multidisciplinary team rather than a single clinician. At the center is usually a neurologist (often an MS specialist) and, in many settings, an MS specialist nurse who provides continuity, education, and a first point of contact. Rehabilitation professionals are essential: physical therapists for strength, balance, and mobility; occupational therapists for daily-living function, energy management, and adaptations; speech-language pathologists for communication and swallowing; and rehabilitation physicians for complex disability. Mental-health professionals address depression, anxiety, and adjustment; continence advisors manage bladder and bowel issues; dietitians support nutrition and weight; and social workers help with employment, benefits, and care planning. Coordinated, proactive multidisciplinary care — ideally through a dedicated MS clinic or center — improves symptom control, safety, and quality of life, and helps people navigate a long and changing illness. Rehabilitation is appropriate at every stage, not just advanced disease, and is tailored to the person's current goals.",
      sources: [
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
        {
          label: "Multiple sclerosis",
          url: "https://www.nhs.uk/conditions/multiple-sclerosis/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["therapy", "multidisciplinary", "rehabilitation", "ms-team"],
    },
    {
      id: "ther-physical-therapy",
      title: "Physical therapy and mobility rehabilitation",
      summary:
        "Physical therapy helps maintain and restore strength, flexibility, balance, and walking, and manages spasticity and the risk of falls. A physiotherapist tailors a program to the person's abilities and goals, prescribes exercises and mobility aids, and adapts as needs change.",
      detail:
        "Physical therapy (physiotherapy) is a cornerstone of MS rehabilitation. A physical therapist assesses strength, tone, range of motion, balance, gait, and endurance, then designs an individualized program to maintain function, compensate for deficits, and prevent secondary problems such as contractures, deconditioning, and falls. Interventions include strengthening and stretching exercises, balance and gait training, spasticity management (stretching, positioning, and coordination with medical treatments), and instruction in the safe use of mobility aids — canes, walkers, ankle-foot orthoses for foot drop, and wheelchairs or scooters when needed — chosen to maximize independence and energy efficiency rather than as a defeat. Therapists also address fall prevention and home safety. Crucially, rehabilitation is beneficial across the disease course, including after a relapse to regain lost function and in progressive MS to preserve mobility and comfort. Because fatigue and heat sensitivity affect exercise tolerance, programs are paced and often timed for cooler parts of the day. The overarching aim is to keep people as active, safe, and independent as possible for as long as possible.",
      sources: [
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
        {
          label: "Multiple sclerosis — Diagnosis and treatment",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/drc-20350274",
          publisher: "Mayo Clinic",
        },
      ],
      tags: ["therapy", "physical-therapy", "mobility", "balance", "falls"],
    },
    {
      id: "ther-exercise",
      title: "Exercise — from discouraged to evidence-based",
      summary:
        "People with MS were once wrongly told to avoid exertion. The evidence is now clear that regular, appropriately tailored exercise is safe and beneficial — improving strength, mobility, fatigue, mood, and fitness, and possibly supporting brain health — and it is recommended as part of MS care.",
      detail:
        "For decades, people with MS were cautioned to rest and avoid exertion, partly because heat and fatigue can transiently worsen symptoms. That advice has been overturned. A substantial body of research now shows that regular, well-designed exercise is safe in MS and produces real benefits: improved muscle strength and aerobic fitness, better walking and balance, reduced fatigue (counterintuitively, exercise lessens MS fatigue rather than worsening it), improved mood and sleep, and better overall quality of life; there is also growing interest in whether exercise supports brain health and may have neuroprotective effects. Both aerobic exercise and resistance/strength training are beneficial, and approaches range from walking, cycling, and swimming to yoga, Pilates, and aquatic exercise (water's cooling and support are helpful for many). Programs should be individualized to ability and disability level — sometimes guided by a physical therapist — and adapted for heat sensitivity (staying cool, hydrating, exercising in cooler conditions) and for balance and safety. The transient worsening of symptoms with heat during exercise (Uhthoff's) is not harmful and resolves with cooling. Exercise is now considered an active, recommended component of MS management for nearly everyone, at whatever level is achievable.",
      sources: [
        {
          label: "Multiple sclerosis — Diagnosis and treatment",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/drc-20350274",
          publisher: "Mayo Clinic",
        },
        {
          label: "Multiple Sclerosis (MS): Symptoms & Treatment",
          url: "https://my.clevelandclinic.org/health/diseases/17248-multiple-sclerosis",
          publisher: "Cleveland Clinic",
        },
      ],
      evidence: "supported",
      tags: ["therapy", "exercise", "fitness", "fatigue", "rehabilitation"],
    },
    {
      id: "ther-occupational-therapy",
      title: "Occupational therapy and energy conservation",
      summary:
        "Occupational therapists help people keep doing the activities that matter — at home and work — through practical strategies, adaptive equipment, and 'energy conservation' techniques that budget limited energy across the day to reduce fatigue and maintain independence.",
      detail:
        "Occupational therapy (OT) focuses on the practical business of daily life: self-care, household tasks, work, parenting, and leisure. An occupational therapist evaluates how MS symptoms — fatigue, weakness, tremor, cognitive change, sensory loss — interfere with valued activities, then provides solutions: adaptive equipment and assistive technology, modifications to the home or workplace, techniques to simplify tasks, and training in compensatory strategies for hand function and cognition. A central OT contribution in MS is energy conservation (sometimes taught as structured programs): planning and prioritizing activities, pacing and taking rest breaks, alternating heavy and light tasks, using labor-saving tools and good ergonomics, and 'banking' energy for what matters most — all of which can reduce the impact of fatigue. OTs also advise on driving, workplace accommodations (and rights under disability law), and cognitive aids such as calendars, reminders, and organizational systems. By tailoring the environment and the approach to the person, OT helps preserve independence and participation even as abilities change.",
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
      tags: ["therapy", "occupational-therapy", "energy-conservation", "adaptation", "independence"],
    },
    {
      id: "ther-fatigue-management",
      title: "Fatigue management (non-drug)",
      summary:
        "Because MS fatigue responds only modestly to medication, non-drug strategies are first-line: energy conservation and pacing, exercise, treating sleep and mood problems, heat management, and addressing secondary causes. A structured, multi-pronged approach works better than any single fix.",
      detail:
        "Fatigue is among the most common and disabling MS symptoms, and because medications for it have only modest evidence, management leans heavily on non-drug strategies — ideally combined. Energy conservation and pacing (planning, prioritizing, taking regular rests, breaking tasks into manageable pieces, and using assistive tools) help match activity to available energy. Regular exercise, somewhat paradoxically, reduces fatigue and improves stamina. Sleep is optimized by treating the things that disrupt it in MS — nocturia (nighttime urination), spasticity, pain, restless legs, and sleep apnea — and by good sleep habits. Mood matters, as depression and anxiety amplify fatigue and are treatable. Heat management (staying cool, cooling garments, air-conditioning) blunts the heat-related dips of Uhthoff's. Clinicians also look for and correct secondary contributors: anemia, thyroid dysfunction, vitamin deficiencies, infections, and sedating medications. Cognitive-behavioral approaches and structured fatigue-management education programs have evidence of benefit. The key message is that MS fatigue, though invisible and frustrating, can be meaningfully reduced by a deliberate, individualized combination of strategies rather than left untreated.",
      sources: [
        {
          label: "MS Symptoms",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/ms-symptoms",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple Sclerosis (MS): Symptoms & Treatment",
          url: "https://my.clevelandclinic.org/health/diseases/17248-multiple-sclerosis",
          publisher: "Cleveland Clinic",
        },
      ],
      tags: ["therapy", "fatigue", "energy-conservation", "sleep", "self-management"],
    },
    {
      id: "ther-cognitive-rehab",
      title: "Cognitive rehabilitation",
      summary:
        "When MS affects thinking, cognitive rehabilitation can help — through assessment to clarify strengths and difficulties, training and compensatory strategies (memory aids, routines, reducing distractions), and treating contributing factors like fatigue, depression, and poor sleep.",
      detail:
        "Cognitive changes in MS — chiefly slowed processing speed, and problems with memory, attention, and multitasking — are common but often manageable. Cognitive rehabilitation begins with assessment (sometimes formal neuropsychological testing) to map the specific pattern of strengths and weaknesses, which is reassuring in itself because it shows that most abilities are preserved and that difficulties are specific rather than global. Intervention takes two complementary forms: restorative training that exercises affected functions (for example computer-based attention or memory training, which has some supporting evidence), and — often more practically useful — compensatory strategies that work around difficulties: external memory aids (calendars, smartphone reminders, note-taking, checklists), establishing consistent routines and a place for important items, reducing distractions, tackling demanding tasks when freshest, and breaking work into smaller steps. Equally important is treating the factors that worsen cognition but are modifiable — fatigue, depression and anxiety, poor sleep, heat, and sedating medications — which can produce noticeable improvement. Occupational therapists, neuropsychologists, and speech-language pathologists may all contribute. Addressing cognition supports work, relationships, safety, and self-management, and acknowledging these 'invisible' difficulties helps people and their families adapt.",
      sources: [
        {
          label: "MS Symptoms",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/ms-symptoms",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["therapy", "cognitive-rehabilitation", "memory", "compensatory-strategies"],
    },
    {
      id: "ther-speech-swallow",
      title: "Speech and swallowing therapy",
      summary:
        "MS can affect speech (slurred or weak voice) and, in more advanced disease, swallowing (dysphagia), which risks choking and aspiration. Speech-language pathologists assess and treat both — with exercises, strategies, communication aids, and safe-swallowing techniques and diet modifications.",
      detail:
        "Speech and swallowing can be affected in MS, particularly with brainstem and cerebellar involvement or in more advanced disease, and a speech-language pathologist (SLP) is the key professional. Speech problems include dysarthria (slurred, slowed, or imprecise speech from weak or poorly coordinated muscles) and changes in voice volume and quality; therapy offers exercises to improve articulation, breath support, and clarity, strategies to be better understood, and — where speech is severely limited — augmentative and alternative communication (AAC) tools, from simple boards to speech-generating devices. Swallowing difficulty (dysphagia) is less common but important because it can cause coughing or choking with meals and, if food or liquid enters the airway (aspiration), pneumonia. An SLP evaluates swallowing (sometimes with specialized imaging), then recommends safe-swallowing techniques (posture, smaller bites, slower pace), changes in food and liquid textures, and, in significant cases, works with the team on nutrition and, rarely, feeding-tube decisions. Addressing speech and swallowing protects communication, social participation, nutrition, and safety, and these services are valuable whenever symptoms appear.",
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
      tags: ["therapy", "speech", "swallowing", "dysphagia", "dysarthria"],
    },
    {
      id: "ther-heat-management",
      title: "Heat management and cooling",
      summary:
        "Because heat temporarily worsens MS symptoms (Uhthoff's phenomenon), staying cool is a simple, effective self-management tool: air-conditioning and fans, cooling vests and accessories, cold drinks, cool showers, exercising in cooler conditions or water, and promptly treating fevers.",
      detail:
        "Managing heat is a practical, low-cost part of living well with MS for the many people who are heat-sensitive. Because even a small rise in body temperature can transiently impair conduction in demyelinated nerves and worsen symptoms (Uhthoff's phenomenon), keeping cool prevents these dips. Useful measures include air-conditioning and fans, cooling products designed for MS (cooling vests, neck wraps, wrist bands, and caps), drinking cold fluids and using ice, taking cool rather than hot showers or baths, and timing activity and exercise for cooler parts of the day or doing it in water. During hot weather, planning errands for mornings or evenings, dressing in light layers, and seeking shade or cool indoor spaces help. Importantly, fevers and infections raise core temperature and commonly trigger a pseudo-relapse, so treating them promptly is part of heat management. The worsening caused by heat is temporary and not damaging — symptoms return to baseline on cooling — so heat management is about comfort and function, not preventing disease progression. (A minority of people are unaffected by heat, or are sensitive instead to cold; strategies are individualized.)",
      sources: [
        {
          label: "MS Symptoms",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/ms-symptoms",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple sclerosis (MedlinePlus)",
          url: "https://medlineplus.gov/ency/article/000737.htm",
          publisher: "NIH / National Library of Medicine (MedlinePlus)",
        },
      ],
      tags: ["therapy", "heat-management", "cooling", "uhthoff", "self-management"],
    },
    {
      id: "ther-mental-health",
      title: "Psychological and mental-health support",
      summary:
        "Living with MS carries a real emotional load, and depression and anxiety are common. Psychological support — counseling, cognitive-behavioral therapy, peer support, and treatment of mood disorders — is an integral part of care, improving wellbeing, coping, fatigue, and even adherence to treatment.",
      detail:
        "Mental and emotional health is integral to MS care, not an optional add-on. The diagnosis and the uncertainty of MS, alongside the disease's direct effects on the brain, make depression and anxiety substantially more common than in the general population, and they worsen fatigue, cognition, quality of life, and adherence to treatment when untreated. Effective support spans several forms: professional counseling and psychotherapy (cognitive-behavioral therapy has good evidence for both depression and MS-related distress, and can be delivered in person or online), treatment of mood disorders with medication when appropriate, mindfulness and stress-management approaches, and peer support — connecting with others who have MS through groups or organizations, which reduces isolation and provides practical wisdom. Addressing adjustment at the time of diagnosis, supporting family members and relationships, and screening for depression and suicidal thoughts (which carry elevated risk in MS) are all important. Reputable MS organizations (such as the National MS Society and the MS Trust) offer helplines, information, and community. Caring for the mind alongside the body improves how people live with MS day to day.",
      sources: [
        {
          label: "Multiple Sclerosis (MS): Symptoms & Treatment",
          url: "https://my.clevelandclinic.org/health/diseases/17248-multiple-sclerosis",
          publisher: "Cleveland Clinic",
        },
        {
          label: "MS Symptoms",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/ms-symptoms",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      tags: ["therapy", "mental-health", "depression", "cbt", "peer-support"],
    },
  ],
});
