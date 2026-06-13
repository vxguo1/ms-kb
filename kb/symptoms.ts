import { defineSection } from "./types.js";

/**
 * Symptoms — the wide range of ways MS can affect the body and mind. Because
 * lesions can occur anywhere in the CNS, almost any neurological function can be
 * involved. This section covers fatigue (often the dominant symptom), vision and
 * eye-movement problems, sensory disturbances and Lhermitte's sign, weakness and
 * spasticity, gait and balance, bladder/bowel/sexual dysfunction, pain,
 * cognition, mood, heat sensitivity (Uhthoff's phenomenon), and the important
 * distinction between a true relapse and a pseudo-relapse.
 *
 * Educational synthesis — not medical advice.
 */
export const symptoms = defineSection({
  id: "symptoms",
  title: "Symptoms",
  description:
    "The wide range of MS symptoms and what causes them: fatigue, vision and eye-movement problems, sensory changes and Lhermitte's sign, weakness and spasticity, gait/balance, bladder/bowel/sexual dysfunction, pain, cognitive change, mood, heat sensitivity (Uhthoff's), and the difference between a true relapse and a temporary pseudo-relapse.",
  entries: [
    {
      id: "sym-fatigue",
      title: "Fatigue — often the most disabling symptom",
      summary:
        "Fatigue affects the large majority of people with MS and is frequently rated their worst symptom. MS fatigue is more than ordinary tiredness — an overwhelming physical and mental exhaustion, often worse in heat and unrelated to how much one has done — and it can limit work and daily life even when other signs are mild.",
      detail:
        "Fatigue is one of the most common symptoms of MS, reported by roughly 80% of people, and is often ranked as the single most disabling — sometimes more limiting than visible problems like walking difficulty. MS-related fatigue (sometimes called lassitude) is qualitatively different from normal tiredness: it can be sudden and overwhelming, out of proportion to activity, present on waking, worsened by heat and humidity, and accompanied by 'cognitive fatigue' (mental fogginess and slowed thinking). Its causes are multiple and overlapping: the disease itself (the extra effort of conducting signals through damaged pathways, and inflammatory factors), plus 'secondary' contributors such as poor sleep (often from nocturia, spasticity, or pain), depression, deconditioning, medication side effects, and other conditions like anemia or thyroid disease. Because secondary causes are treatable, evaluation looks for and addresses them. Management combines energy-conservation strategies, exercise (which counterintuitively reduces fatigue), heat management, treating sleep and mood, and sometimes medications — though drug options have only modest evidence. Fatigue is 'invisible', which is part of why it is so often underestimated by others.",
      sources: [
        {
          label: "MS Symptoms",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/ms-symptoms",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple sclerosis — Symptoms and causes",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/symptoms-causes/syc-20350269",
          publisher: "Mayo Clinic",
        },
      ],
      tags: ["symptoms", "fatigue", "invisible", "energy"],
    },
    {
      id: "sym-vision-optic-neuritis",
      title: "Vision and eye-movement problems",
      summary:
        "Visual symptoms are common and often the first sign of MS. Optic neuritis — inflammation of the optic nerve — causes painful loss or blurring of vision in one eye, usually with good recovery. MS can also cause double vision and oscillating vision from damage to the brainstem pathways that coordinate eye movement.",
      detail:
        "The visual system is frequently affected in MS. Optic neuritis, inflammation and demyelination of the optic nerve, is a classic presenting feature: it typically causes loss or blurring of vision in one eye over hours to days, dimming of colors (especially red), and pain that worsens with eye movement. Vision usually recovers substantially over weeks, though subtle deficits can remain; a single episode of optic neuritis may be a clinically isolated syndrome that does or does not progress to MS. MS also disrupts the brainstem circuits that coordinate the two eyes: internuclear ophthalmoplegia (from a lesion in the medial longitudinal fasciculus) causes double vision and a characteristic difficulty moving one eye inward, and nystagmus (involuntary rhythmic eye movements) can cause oscillating or jumpy vision (oscillopsia). Blurred or double vision can also worsen transiently with heat (Uhthoff's phenomenon). Most visual symptoms are managed by treating the underlying relapse (steroids can speed optic-neuritis recovery, though they do not change the final outcome) and with rehabilitation strategies; an ophthalmologic and neurologic assessment helps distinguish MS-related changes from other eye conditions.",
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
      tags: ["symptoms", "vision", "optic-neuritis", "diplopia", "nystagmus"],
    },
    {
      id: "sym-sensory-lhermitte",
      title: "Sensory symptoms and Lhermitte's sign",
      summary:
        "Numbness, tingling, burning, 'pins and needles', and bands of altered sensation are among the most common MS symptoms. A distinctive feature is Lhermitte's sign — a brief electric-shock sensation running down the spine or into the limbs when the neck is bent forward, from a lesion in the cervical spinal cord.",
      detail:
        "Sensory disturbances are extremely common in MS and are often the first symptom. They include numbness, tingling, prickling or 'pins and needles' (paresthesia), burning or itching sensations, reduced or distorted sensation, and tight 'banding' feelings around the trunk or a limb — the last sometimes called the 'MS hug' (a girdling, squeezing sensation from spinal-cord involvement, which can be uncomfortable and alarming but is not dangerous in itself). A characteristic sign is Lhermitte's phenomenon: a sudden, brief electric-shock-like sensation that shoots down the back and sometimes into the arms or legs when the neck is flexed forward, caused by a demyelinating lesion in the cervical (neck) spinal cord. Sensory symptoms can be transient or persistent, and while some are merely bothersome, others (such as painful dysesthesias) significantly affect quality of life. Because sensation also guides balance and hand function, sensory loss can contribute to clumsiness and falls. Management ranges from reassurance for mild, fluctuating numbness to neuropathic-pain medications and rehabilitation strategies for troublesome or painful sensory symptoms.",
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
      tags: ["symptoms", "sensory", "lhermitte", "paresthesia", "ms-hug"],
    },
    {
      id: "sym-weakness-spasticity",
      title: "Weakness and spasticity",
      summary:
        "Damage to motor pathways causes muscle weakness, and often spasticity — muscle stiffness and involuntary tightening or spasms, especially in the legs. Spasticity can range from mild tightness to painful spasms that interfere with walking, sleep, and comfort, and it is one of the more treatable MS symptoms.",
      detail:
        "MS commonly affects the motor pathways descending from the brain through the spinal cord, producing weakness (often in the legs, sometimes one-sided) and spasticity. Spasticity is increased muscle tone — stiffness, resistance to movement, and involuntary contractions — arising when damaged nerve signals leave muscles over-activated. It most often involves the legs, can cause sustained tightness or sudden spasms (including painful night-time spasms and a tendency for the legs to stiffen or jerk), and may worsen with infection, pain, or position. Mild spasticity sometimes aids weak legs by providing support; more severe spasticity impairs walking, transfers, sleep, and comfort, and can lead to contractures if untreated. Management is layered: regular stretching and physiotherapy, good positioning, and treating triggers (such as bladder infections or pressure sores) come first; oral muscle relaxants (baclofen, tizanidine, gabapentin), and for focal spasticity botulinum toxin injections, are added as needed; and for severe, refractory spasticity an intrathecal baclofen pump can deliver medication directly to the spinal fluid. Spasticity is covered further in the medications and therapies sections.",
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
      tags: ["symptoms", "weakness", "spasticity", "spasms", "motor"],
    },
    {
      id: "sym-gait-balance",
      title: "Walking, balance, and coordination",
      summary:
        "Difficulty walking is one of the most visible effects of MS, arising from a mix of weakness, spasticity, imbalance, sensory loss, fatigue, and tremor. Problems with coordination and balance (cerebellar ataxia) and dizziness or vertigo are also common and raise the risk of falls.",
      detail:
        "Mobility problems in MS are usually multifactorial. Walking can be impaired by leg weakness, spasticity, loss of position sense, fatigue, visual problems, and incoordination, often in combination. Damage to the cerebellum and its connections produces ataxia — unsteady, clumsy movement, a wide-based gait, intention tremor (shaking that worsens as the hand approaches a target), and difficulty with fine coordination — which can be among the more difficult symptoms to treat. Vertigo (a spinning sensation) and dizziness arise from brainstem or cerebellar involvement. Foot drop (difficulty lifting the front of the foot) contributes to tripping. These problems increase the risk of falls, which is a real safety concern. Management is largely rehabilitative: physical therapy to build strength, balance, and safe gait patterns; mobility aids (canes, walkers, ankle-foot orthoses); home safety measures; and treatment of contributing symptoms such as spasticity and fatigue. The medication dalfampridine (fampridine) can improve walking speed in some people by enhancing nerve conduction. Maintaining activity and addressing fall risk are central to preserving independence.",
      sources: [
        {
          label: "MS Symptoms",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/ms-symptoms",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple sclerosis — Symptoms and causes",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/symptoms-causes/syc-20350269",
          publisher: "Mayo Clinic",
        },
      ],
      tags: ["symptoms", "gait", "balance", "ataxia", "tremor", "falls"],
    },
    {
      id: "sym-bladder-bowel-sexual",
      title: "Bladder, bowel, and sexual dysfunction",
      summary:
        "MS often disrupts the nerves controlling the bladder, bowel, and sexual function. Bladder problems (urgency, frequency, incontinence, or incomplete emptying) are especially common and very treatable. Bowel issues (constipation more than incontinence) and sexual dysfunction are also frequent and deserve open discussion.",
      detail:
        "The spinal-cord pathways that control the bladder, bowel, and sexual organs are frequently affected in MS. Bladder dysfunction affects a large majority over time and takes two main forms (often mixed): an overactive bladder (urgency, frequency, nocturia, and urge incontinence) and incomplete emptying (retention), which can overlap and which raise the risk of urinary tract infections — themselves a common trigger of pseudo-relapses. Bladder problems are among the most treatable MS symptoms, with strategies ranging from fluid-timing and pelvic-floor work to medications, intermittent self-catheterization, and botulinum toxin injections into the bladder. Bowel dysfunction is also common, with constipation predominating (from slowed transit, reduced mobility, and medication effects), and occasionally urgency or incontinence; management emphasizes fiber, fluids, routine, and bowel programs. Sexual dysfunction is frequent in both men and women — reduced sensation, erectile or lubrication difficulties, lowered libido, and difficulty with orgasm — arising directly from nerve damage and indirectly from fatigue, spasticity, mood, and medications. These intimate symptoms are under-reported because they are awkward to raise, yet they respond to evaluation and treatment, so clinicians are encouraged to ask and patients encouraged to bring them up.",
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
      tags: ["symptoms", "bladder", "bowel", "sexual-dysfunction", "continence"],
    },
    {
      id: "sym-pain",
      title: "Pain in MS",
      summary:
        "Pain is common in MS and comes in two main types: neuropathic pain from damaged nerves (burning, stabbing, or shock-like — including trigeminal neuralgia and the 'MS hug') and musculoskeletal pain from spasticity, immobility, and altered posture. Both are treatable, with different approaches.",
      detail:
        "Once thought rare in MS, pain is now recognized as common and important. It falls into broad categories. Neuropathic (nerve) pain arises directly from CNS damage and includes burning or aching dysesthesias (often in the legs or feet), the squeezing 'MS hug', Lhermitte's electric-shock sensation, and trigeminal neuralgia — brief, severe, stabbing facial pain that is more common in MS than in the general population and can be triggered by touch, chewing, or talking. Neuropathic pain is typically treated with medications such as gabapentin, pregabalin, carbamazepine (especially for trigeminal neuralgia), amitriptyline, or duloxetine, rather than ordinary painkillers. Musculoskeletal and secondary pain results from spasticity and spasms, abnormal posture and gait, weakness, immobility, and overuse of compensating muscles — for example back, hip, or neck pain — and responds to physiotherapy, spasticity treatment, posture and seating adjustments, and exercise. Headache and the pain of optic neuritis are also seen. Because pain in MS often has more than one cause, careful assessment of its type and source guides effective, targeted treatment, and unmanaged pain worsens sleep, mood, and fatigue.",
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
      tags: ["symptoms", "pain", "neuropathic", "trigeminal-neuralgia", "ms-hug"],
    },
    {
      id: "sym-cognition",
      title: "Cognitive changes",
      summary:
        "Up to half or more of people with MS experience some cognitive change — most often slowed information processing, and problems with memory, attention, and multitasking. It is usually mild to moderate, rarely a global dementia, but it can affect work and daily life and is now taken seriously and assessed.",
      detail:
        "Cognitive symptoms are common in MS and were historically overlooked. Estimates vary, but something on the order of 40–65% of people with MS have measurable cognitive changes at some point. The pattern is fairly specific: the most affected domains are processing speed (how quickly one takes in and works with information), episodic memory (learning and recalling new information), attention and concentration, executive function (planning, organizing, multitasking), and visuospatial processing, while overall intelligence, language, and long-established knowledge are usually preserved. Severe, global dementia is uncommon. Cognitive difficulty correlates more with overall brain damage and atrophy on MRI than with any single lesion, and can occur even early and in people with little physical disability. It is worsened by fatigue, depression, poor sleep, heat, and some medications, all of which are modifiable. Because cognitive change affects employment, relationships, and self-management, it is increasingly screened for (with brief tests such as the Symbol Digit Modalities Test) and addressed through cognitive rehabilitation, compensatory strategies (lists, routines, reducing distractions), treating contributing factors, and — indirectly — controlling the disease with effective therapy. Acknowledging these 'invisible' difficulties is itself helpful.",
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
      tags: ["symptoms", "cognition", "processing-speed", "memory", "invisible"],
    },
    {
      id: "sym-mood-depression",
      title: "Depression, anxiety, and emotional changes",
      summary:
        "Depression and anxiety are markedly more common in MS than in the general population, from both the biological effects of the disease and the stress of living with it. MS can also cause pseudobulbar affect — involuntary laughing or crying. These are treatable, and addressing them improves quality of life.",
      detail:
        "Mood and emotional symptoms are a core, treatable part of MS. Major depression occurs in MS at several times the general-population rate — a lifetime risk often cited around 50% — driven by a combination of the disease's direct effects on the brain, inflammation, the burden of chronic illness and uncertainty, and sometimes medication side effects. Anxiety is likewise common and frequently coexists with depression. These are not signs of weakness or merely 'understandable sadness' to be left alone: depression in MS worsens fatigue, cognition, and quality of life, and is associated with an elevated suicide risk, so it warrants active screening and treatment with psychotherapy, antidepressants, and support. A more specific symptom is pseudobulbar affect (PBA) — sudden, involuntary, and exaggerated episodes of crying or laughing that may not match how the person actually feels, caused by disruption of brain pathways controlling emotional expression; it can be embarrassing and is treatable. Emotional changes can also include irritability and, occasionally, euphoria. Because mood symptoms are common, impactful, and responsive to treatment, mental-health care is integral to MS management, not optional.",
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
      tags: ["symptoms", "depression", "anxiety", "pseudobulbar-affect", "mental-health"],
    },
    {
      id: "sym-heat-uhthoff",
      title: "Heat sensitivity (Uhthoff's phenomenon)",
      summary:
        "Many people with MS find their symptoms worsen temporarily when they get hot — from exercise, fever, hot weather, or a hot bath. This is Uhthoff's phenomenon: heat slows conduction in already-demyelinated nerves. Symptoms return to baseline once cooled; it is not a true relapse or new damage.",
      detail:
        "Heat sensitivity is a hallmark quirk of MS. When body temperature rises even slightly — through exercise, hot or humid weather, fever, a hot shower or bath, or sometimes a heavy meal — symptoms such as blurred vision, fatigue, weakness, or numbness can temporarily worsen. This is Uhthoff's phenomenon, and it occurs because heat further impairs electrical conduction along nerves that are already demyelinated, pushing marginal pathways into failure. The key features are that it is temporary and reversible: once the person cools down, symptoms return to their baseline, and crucially it does not represent new inflammation, new damage, or a true relapse (it is a classic cause of a 'pseudo-relapse'). Historically, the 'hot bath test' was even used to suggest MS before MRI existed. Understanding Uhthoff's is practically useful: it reassures people that a heat-related dip is not the disease advancing, and it points to simple management — staying cool, using fans, air-conditioning, cooling garments and cold drinks, exercising in cooler conditions or water, and promptly treating fevers and infections. A minority of people are heat-insensitive or even feel worse in the cold, reflecting the individual variability of MS.",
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
      tags: ["symptoms", "heat-sensitivity", "uhthoff", "pseudo-relapse", "cooling"],
    },
    {
      id: "sym-relapse-vs-pseudorelapse",
      title: "Relapse vs. pseudo-relapse",
      summary:
        "A true relapse is new inflammation causing new or worsening symptoms lasting more than 24 hours, not explained by other causes. A pseudo-relapse is a temporary flare of OLD symptoms triggered by heat, infection, fatigue, or stress, without new damage. Telling them apart guides treatment — pseudo-relapses need the trigger fixed, not steroids.",
      detail:
        "Distinguishing a genuine relapse from a pseudo-relapse (also called a pseudo-exacerbation) is a practical skill in MS care. A true relapse reflects a new focus of inflammatory demyelination: it brings new neurological symptoms, or a clear worsening of existing ones, that develop over hours to days, last more than 24 hours, occur at least 30 days after any prior relapse, and are not attributable to another cause. A pseudo-relapse mimics this but is driven by something other than new CNS inflammation — most commonly a rise in body temperature or a systemic stressor such as a urinary tract or other infection, fever, overexertion, heat, dehydration, poor sleep, pain, or stress. In a pseudo-relapse, previously damaged pathways falter temporarily, re-creating old symptoms, which then resolve once the trigger is corrected (the infection treated, the body cooled, rest taken). The distinction matters because the treatments differ: a true relapse may warrant corticosteroids, whereas a pseudo-relapse calls for finding and fixing the trigger (for example treating an infection) rather than escalating MS therapy. Because infection is such a common culprit, clinicians often check for it — especially a urinary tract infection — when symptoms flare. Frequent or severe true relapses may also prompt reconsidering the disease-modifying therapy.",
      sources: [
        {
          label: "Multiple sclerosis — Symptoms and causes",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/symptoms-causes/syc-20350269",
          publisher: "Mayo Clinic",
        },
        {
          label: "MS Symptoms",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/ms-symptoms",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      tags: ["symptoms", "relapse", "pseudo-relapse", "infection", "triggers"],
    },
  ],
});
