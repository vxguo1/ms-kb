import { defineSection } from "./types.js";

/**
 * Caregiving & support — the people around the person with MS. Covers the
 * evolving role of a care partner across a long and unpredictable disease,
 * understanding the "invisible" symptoms (fatigue, cognition, mood), changing
 * relationships and intimacy, children and young carers, practical and
 * financial support, communicating and planning together, caring through
 * advanced MS, and — crucially — caregiver wellbeing and avoiding burnout.
 *
 * Educational synthesis — not medical advice.
 */
export const caregiving = defineSection({
  id: "caregiving",
  title: "Caregiving & Support",
  description:
    "Support for care partners and families: the evolving caregiver role across an unpredictable disease, understanding invisible symptoms, relationships and intimacy, children and young carers, practical and financial help, communication and planning, advanced-MS care, and protecting the caregiver's own wellbeing.",
  entries: [
    {
      id: "care-evolving-role",
      title: "The evolving role of a care partner",
      summary:
        "MS support is rarely constant. Because the disease is variable and often slow, a care partner's role shifts over time — sometimes mostly emotional and practical help between relapses, sometimes intense hands-on care after a flare or as disability accumulates — and may change unpredictably. Flexibility and good information help.",
      detail:
        "Supporting someone with MS is unlike caring through a steadily declining illness. MS is variable and unpredictable: many people are largely independent for years, with a partner's help focused on emotional support, sharing the mental load of managing a chronic disease, attending appointments, and pitching in during fatigue or after a relapse — while at other times, especially after a disabling relapse or as the disease progresses, hands-on help with mobility, personal care, or household tasks may be needed, then sometimes ease again as a relapse recovers. This fluctuation can be disorienting for both people, and 'invisible' symptoms (fatigue, cognitive change, pain) can make needs hard for others to see or anticipate. The term 'care partner' is often preferred to 'caregiver' early on, reflecting a shared, collaborative relationship rather than one-directional care. Helpful foundations include learning about MS together, planning flexibly, agreeing on how to ask for and offer help without eroding the person's autonomy, and connecting with MS organizations for information and support. Recognizing that the role will change — and that needing more help at times is not failure — eases the journey for everyone.",
      sources: [
        {
          label: "Carepartner Support Resources for People Affected by MS",
          url: "https://www.nationalmssociety.org/article/carepartner-support-resources",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple sclerosis",
          url: "https://www.nhs.uk/conditions/multiple-sclerosis/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["caregiving", "care-partner", "role", "unpredictability"],
    },
    {
      id: "care-invisible-symptoms",
      title: "Understanding the invisible symptoms",
      summary:
        "Some of the hardest MS symptoms — fatigue, cognitive change, pain, and mood — are invisible to others, which can lead to misunderstanding ('but you look fine'). Recognizing these as real, disease-driven, and fluctuating is one of the most valuable things a care partner can do.",
      detail:
        "Much of what makes MS difficult is invisible. Profound fatigue, slowed thinking and memory lapses, neuropathic pain, depression and anxiety, heat sensitivity, and bladder urgency are often not apparent from the outside, and they can vary hour to hour and day to day. This invisibility creates a particular strain: others — sometimes including close family — may underestimate the symptoms, attribute them to laziness or disinterest, or expect consistency the person cannot deliver ('you were fine yesterday'). For a care partner, understanding that these symptoms are real, neurologically based, and genuinely fluctuating is transformative. Practical implications follow: not taking cancelled plans or a need to rest personally; recognizing that fatigue and cognitive load are limited resources to be budgeted; helping reduce heat, distractions, or other triggers; and supporting use of strategies (rest, pacing, memory aids) without nagging. It also helps to learn how the specific person experiences MS, since patterns differ. Validating invisible symptoms — believing them and adjusting accordingly — reduces conflict and isolation and is itself a meaningful form of support.",
      sources: [
        {
          label: "Carepartner Support Resources for People Affected by MS",
          url: "https://www.nationalmssociety.org/article/carepartner-support-resources",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "MS Symptoms",
          url: "https://www.nationalmssociety.org/understanding-ms/what-is-ms/ms-symptoms",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      tags: ["caregiving", "invisible-symptoms", "fatigue", "understanding"],
    },
    {
      id: "care-relationships-intimacy",
      title: "Relationships, roles, and intimacy",
      summary:
        "MS can reshape a couple's roles, finances, and intimacy. Open communication, sharing responsibilities fairly, preserving the partnership (not just the patient–caregiver dynamic), and addressing sexual changes directly all help relationships stay strong through the disease.",
      detail:
        "A chronic illness like MS inevitably affects relationships. Roles may shift — in income, household tasks, parenting, and decision-making — which can strain a partnership if changes are unspoken or feel unfair, and can erode both people's sense of identity. Intimacy and sexuality are commonly affected, both directly (nerve damage causing reduced sensation, erectile or lubrication difficulties, or trouble with orgasm) and indirectly (fatigue, spasticity, pain, bladder concerns, mood, body image, and the awkwardness of a partner becoming a caregiver); these are treatable and worth raising with clinicians, and maintaining closeness can involve broadening what intimacy means. The healthiest adaptation tends to preserve the relationship as a partnership rather than collapsing it into patient-and-caregiver — keeping shared activities, mutual support, humor, and joint decision-making. Practical steps include honest, ongoing communication about needs and fears, fairly renegotiating responsibilities, accepting outside help so the partner is not the sole support, and seeking couples counseling when needed. MS organizations offer resources on relationships and intimacy, and acknowledging these challenges openly tends to strengthen rather than threaten a bond.",
      sources: [
        {
          label: "Carepartner Support Resources for People Affected by MS",
          url: "https://www.nationalmssociety.org/article/carepartner-support-resources",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple Sclerosis (MS): Symptoms & Treatment",
          url: "https://my.clevelandclinic.org/health/diseases/17248-multiple-sclerosis",
          publisher: "Cleveland Clinic",
        },
      ],
      tags: ["caregiving", "relationships", "intimacy", "roles"],
    },
    {
      id: "care-children-young-carers",
      title: "Children, parenting, and young carers",
      summary:
        "Children sense when a parent has MS, and age-appropriate honesty usually reassures them more than silence. Some children take on caring roles ('young carers') and need recognition and support so that their own development, schooling, and wellbeing are protected.",
      detail:
        "When a parent has MS, children are affected too, and how the family handles it matters. Children often notice more than adults assume; age-appropriate, honest explanations — that MS is not contagious, not their fault, not usually fatal, and that the parent is being cared for — tend to reduce anxiety more than secrecy, which can leave children imagining something worse. Explanations and reassurance should be revisited as children grow and as the disease changes. Some children and teenagers take on caregiving responsibilities — helping with mobility, household tasks, younger siblings, or emotional support — and are known as 'young carers'. While many cope well and even gain maturity and empathy, excessive caring responsibilities can affect their schooling, friendships, mental health, and development, sometimes invisibly. They benefit from being recognized, included in age-appropriate information, reassured that adult needs are not their sole responsibility, and connected with young-carer support services where available. Keeping children's lives as normal as possible, maintaining their own activities, and ensuring they have other trusted adults to talk to all help. MS organizations provide resources specifically for talking with children and for supporting young carers.",
      sources: [
        {
          label: "Carepartner Support Resources for People Affected by MS",
          url: "https://www.nationalmssociety.org/article/carepartner-support-resources",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple sclerosis",
          url: "https://www.nhs.uk/conditions/multiple-sclerosis/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["caregiving", "children", "parenting", "young-carers"],
    },
    {
      id: "care-practical-financial",
      title: "Practical, financial, and work support",
      summary:
        "MS can affect employment and income while adding costs, and may require home adaptations and help with daily tasks. Social workers and MS organizations can guide families to disability benefits, workplace rights, equipment, and community services — support that reduces strain and preserves independence.",
      detail:
        "Beyond hands-on care, MS brings practical and financial challenges that support services can help with. Employment is often affected — by fatigue, cognition, mobility, or relapses — and people have workplace rights and may benefit from accommodations (flexible hours, rest breaks, remote work, ergonomic or assistive equipment) under disability law; vocational support can help people stay in work or transition when needed. When work is reduced or stopped, disability benefits and financial-assistance programs become important, and navigating them is easier with guidance from a social worker or an MS organization's resources. Practical needs may include home modifications (grab bars, ramps, stairlifts, bathroom adaptations), mobility and assistive equipment, transportation, and help with household tasks or personal care, some of which may be funded or subsidized. Care partners are often the ones researching and arranging these supports, which is itself demanding. Connecting early with a social worker, occupational therapist, and reputable MS organizations (such as the National MS Society's helpline and resources) helps families anticipate needs and access entitlements rather than struggling alone, easing both financial pressure and caregiving load.",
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
      tags: ["caregiving", "finances", "employment", "benefits", "home-adaptation"],
    },
    {
      id: "care-communication-planning",
      title: "Communication and planning together",
      summary:
        "Honest, ongoing communication — about symptoms, needs, fears, and decisions — keeps care collaborative and prevents resentment. Planning ahead together for possible changes, while respecting the person's autonomy and choices, reduces crises and keeps the person with MS in the driver's seat.",
      detail:
        "Good communication is the connective tissue of MS caregiving. Because symptoms are often invisible and fluctuating, the person with MS and their care partner need to talk openly about how things actually are — what help is wanted and what is not, what is hard to admit, what each person fears — rather than guessing or assuming. This protects against two common pitfalls: the care partner over-helping in ways that undermine autonomy and dignity, and the person with MS minimizing needs until a crisis. Equally valuable is planning ahead together while there is time and stability: discussing how to handle relapses, what adaptations or support might be needed if disability increases, financial and work contingencies, and — over the longer term — preferences for future care and advance directives. The guiding principle is shared decision-making that keeps the person with MS in control of their own life and choices for as long as possible; planning is offered, not imposed. Involving the wider care team, and sometimes a counselor, helps these conversations. Revisiting them periodically, as the disease and circumstances change, keeps everyone aligned and reduces the sense of being blindsided.",
      sources: [
        {
          label: "Carepartner Support Resources for People Affected by MS",
          url: "https://www.nationalmssociety.org/article/carepartner-support-resources",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Multiple Sclerosis (MS): Symptoms & Treatment",
          url: "https://my.clevelandclinic.org/health/diseases/17248-multiple-sclerosis",
          publisher: "Cleveland Clinic",
        },
      ],
      tags: ["caregiving", "communication", "planning", "autonomy", "shared-decision-making"],
    },
    {
      id: "care-advanced-ms",
      title: "Caring through advanced MS",
      summary:
        "A minority of people develop significant disability requiring extensive care. This stage demands attention to mobility and transfers, skin and pressure-sore prevention, continence, swallowing and nutrition, communication, and comfort — usually with professional and community support, not the family alone.",
      detail:
        "While many people with MS never become severely disabled, a minority progress to advanced disease requiring substantial, sometimes round-the-clock care, and care partners need both skills and outside support at this stage. Key areas include safe mobility and transfers (with equipment such as hoists and the right wheelchair or seating to prevent injury to the person and the carer), prevention of pressure sores through repositioning, good skin care, and appropriate cushions and mattresses, and management of continence. Swallowing difficulty raises concerns about nutrition, hydration, and aspiration, sometimes prompting team discussions about diet modification or feeding tubes. Communication aids become important if speech is affected. Throughout, the focus shifts increasingly toward comfort, dignity, and quality of life. Critically, advanced-MS care should not fall on family alone: professional caregivers, district/community nursing, occupational and physical therapy, continence and rehabilitation services, social work, and — where appropriate — palliative care provide expertise, equipment, and respite. Planning, accessing entitlements, and coordinating this team are demanding, and care partners deserve their own support and breaks. Good advanced-MS care is multidisciplinary and aims to keep the person comfortable, respected, and as engaged as possible.",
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
      tags: ["caregiving", "advanced-ms", "disability", "comfort", "support"],
    },
    {
      id: "care-caregiver-wellbeing",
      title: "Caregiver wellbeing and avoiding burnout",
      summary:
        "Care partners are at real risk of exhaustion, stress, depression, and neglecting their own health. Looking after themselves — through respite, support, limits, and their own care — is not selfish but essential; a depleted caregiver cannot sustain good care, and their wellbeing matters in its own right.",
      detail:
        "Caregiving over the long, uncertain course of MS takes a toll, and protecting the care partner's own wellbeing is essential — for them and for the person they support. Caregivers face elevated rates of stress, anxiety, depression, fatigue, social isolation, and neglect of their own health and medical care, especially when caregiving is intense or prolonged and when they try to do everything alone. 'Caregiver burnout' — physical and emotional exhaustion, sometimes with resentment, guilt, or detachment — is a recognized risk. Preventing it rests on a few principles: accepting and arranging help rather than shouldering everything (family, friends, paid carers, community services, and respite care that provides genuine breaks); maintaining one's own health, sleep, activities, relationships, and interests; seeking emotional support through counseling, caregiver support groups, or MS-organization helplines; setting realistic limits and letting go of perfection; and recognizing that needing support is normal, not a failure. Respite — short breaks from caregiving — is particularly important and should be planned, not deferred until crisis. Many MS organizations offer dedicated caregiver resources, support groups, and helplines. A care partner's wellbeing has value in its own right, and tending to it makes sustained, compassionate care possible.",
      sources: [
        {
          label: "Carepartner Support Resources for People Affected by MS",
          url: "https://www.nationalmssociety.org/article/carepartner-support-resources",
          publisher: "National Multiple Sclerosis Society",
        },
        {
          label: "Get Support: MS Support Resources",
          url: "https://www.nationalmssociety.org/resources/get-support",
          publisher: "National Multiple Sclerosis Society",
        },
      ],
      tags: ["caregiving", "burnout", "respite", "caregiver-health", "self-care"],
    },
  ],
});
