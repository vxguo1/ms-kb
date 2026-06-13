import { defineSection } from "./types.js";

/**
 * Diagnosis & differential — how MS is diagnosed and what it must be
 * distinguished from. Covers the McDonald criteria (dissemination in space and
 * time), MRI lesions, the lumbar puncture and oligoclonal bands, evoked
 * potentials, the clinical history and examination, the problem of
 * misdiagnosis, and the important MS mimics — especially NMOSD (aquaporin-4
 * antibody disease) and MOGAD, which look like MS but are different diseases
 * treated differently.
 *
 * Educational synthesis — not medical advice.
 */
export const diagnosis = defineSection({
  id: "diagnosis",
  title: "Diagnosis & Differential",
  description:
    "How MS is diagnosed and what it must be distinguished from: the McDonald criteria (dissemination in space and time), MRI lesions, lumbar puncture and oligoclonal bands, evoked potentials, the clinical history and exam, the misdiagnosis problem, and key mimics — NMOSD (aquaporin-4) and MOGAD — that resemble MS but require different treatment.",
  entries: [
    {
      id: "dx-no-single-test",
      title: "There is no single test for MS",
      summary:
        "MS is diagnosed by combining the clinical history and neurological exam with MRI and sometimes spinal-fluid analysis, after excluding other conditions. No one blood test or scan proves MS; the diagnosis rests on showing damage scattered in space and time, with no better explanation.",
      detail:
        "Diagnosing MS is a clinical process of pattern recognition and exclusion, not a single positive test. A neurologist gathers the story (symptoms suggesting CNS demyelination, separated in time and affecting different parts of the nervous system), performs a detailed neurological examination, and then uses investigations — chiefly MRI of the brain and spinal cord, and often a lumbar puncture — to demonstrate two core requirements: dissemination in space (damage in more than one CNS location) and dissemination in time (damage that occurred at more than one time point), while ruling out conditions that can mimic MS. The formalization of these requirements is the McDonald criteria. Because there is no definitive standalone test, accuracy depends on an experienced clinician integrating all the evidence; this is also why misdiagnosis is a real risk and why atypical features should prompt reconsideration. Getting the diagnosis right matters enormously, because MS treatments are powerful and long-term, and several mimics (such as NMOSD) can be worsened by drugs used for MS.",
      sources: [
        {
          label: "Multiple sclerosis — Diagnosis and treatment",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/drc-20350274",
          publisher: "Mayo Clinic",
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["diagnosis", "clinical", "exclusion", "dissemination"],
    },
    {
      id: "dx-mcdonald-criteria",
      title: "The McDonald criteria (2017 revisions)",
      summary:
        "The McDonald criteria are the international standard for diagnosing MS. They define how to show dissemination in space and time using clinical attacks and MRI, and — in the 2017 revision — allow spinal-fluid oligoclonal bands to substitute for dissemination in time, enabling earlier diagnosis.",
      detail:
        "The McDonald criteria, first published in 2001 and revised several times (most recently in 2017), provide the agreed framework for diagnosing MS by combining clinical and MRI evidence of dissemination in space (DIS) and time (DIT). DIS means lesions in two or more of the characteristic CNS regions (periventricular, cortical/juxtacortical, infratentorial, and spinal cord). DIT means either a new lesion appearing on a later scan, the simultaneous presence of an enhancing and a non-enhancing lesion, or a second clinical attack. The 2017 revisions, intended to allow earlier and more accurate diagnosis, made two notable changes: cerebrospinal-fluid oligoclonal bands can fulfill the time requirement (so a person with a typical first attack, DIS on MRI, and oligoclonal bands can be diagnosed without waiting for a second attack), and both symptomatic and cortical lesions can count toward the lesion tally. The criteria also stress excluding alternative diagnoses. Diagnostic criteria continue to evolve as imaging and biomarkers improve (for example, the central vein sign and the paramagnetic rim lesion are being studied to increase specificity).",
      sources: [
        {
          label: "Diagnosis of multiple sclerosis: 2017 revisions of the McDonald criteria",
          url: "https://www.thelancet.com/journals/laneur/article/PIIS1474-4422(17)30470-2/fulltext",
          publisher: "The Lancet Neurology (Thompson et al.)",
          year: 2018,
        },
        {
          label:
            "Diagnosis of multiple sclerosis: 2017 revisions of the McDonald criteria (abstract)",
          url: "https://pubmed.ncbi.nlm.nih.gov/29275977/",
          publisher: "PubMed / NIH (The Lancet Neurology, Thompson et al.)",
          year: 2018,
        },
      ],
      tags: ["diagnosis", "mcdonald-criteria", "dis", "dit", "oligoclonal-bands"],
    },
    {
      id: "dx-mri",
      title: "MRI: the key imaging test",
      summary:
        "Magnetic resonance imaging is the single most useful test in MS. It reveals demyelinating lesions in the brain and spinal cord, shows whether damage is disseminated in space and time, detects active (gadolinium-enhancing) lesions, and is used to monitor disease and treatment response over time.",
      detail:
        "MRI revolutionized MS diagnosis and remains central to both diagnosis and ongoing management. It visualizes MS lesions as bright spots on T2-weighted and FLAIR sequences, typically in characteristic locations: around the ventricles (periventricular, often ovoid 'Dawson's fingers'), in the cortex/juxtacortical white matter, in the brainstem and cerebellum (infratentorial), and in the spinal cord. Lesions in multiple such regions satisfy dissemination in space; new lesions over time, or the coexistence of enhancing and non-enhancing lesions, satisfy dissemination in time. Intravenous gadolinium contrast highlights active lesions where the blood–brain barrier is currently disrupted (acute inflammation), helping distinguish recent from old damage. Beyond diagnosis, serial MRI is the workhorse of monitoring — detecting new or enlarging lesions that signal disease activity even without symptoms, which can prompt a change of therapy. Advanced measures (brain-volume loss/atrophy, the central vein sign, paramagnetic rim lesions) are increasingly used in research and specialist practice to improve specificity and to gauge the smouldering, progressive component of the disease.",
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
      tags: ["diagnosis", "mri", "lesions", "gadolinium", "monitoring"],
    },
    {
      id: "dx-lumbar-puncture-ocb",
      title: "Lumbar puncture and oligoclonal bands",
      summary:
        "A lumbar puncture samples cerebrospinal fluid to look for signs of immune activity in the CNS — most importantly oligoclonal bands, antibody patterns found in the fluid but not the blood. They are present in most people with MS and, since 2017, can help confirm the diagnosis earlier.",
      detail:
        "A lumbar puncture (spinal tap) collects cerebrospinal fluid (CSF) from the lower back to analyze for evidence of inflammation and antibody production within the CNS. The key finding in MS is oligoclonal bands (OCBs): distinct bands of immunoglobulin present in the CSF but not in a simultaneously drawn blood sample, indicating antibody production confined to the CNS. OCBs are found in roughly 85–95% of people with MS, though they are not unique to MS (they occur in other inflammatory and infectious CNS diseases), so they are interpreted in context. The CSF may also show a raised IgG index and, increasingly, elevated kappa free light chains, another marker of intrathecal antibody synthesis. The 2017 McDonald criteria elevated the diagnostic value of OCBs by allowing them to substitute for dissemination in time, enabling diagnosis at a first attack when MRI shows dissemination in space. A lumbar puncture is not always required — many people are diagnosed on clinical and MRI grounds alone — but it is especially helpful in atypical or progressive presentations, and CSF analysis also helps exclude infections and other mimics.",
      sources: [
        {
          label: "Multiple sclerosis — Diagnosis and treatment",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/drc-20350274",
          publisher: "Mayo Clinic",
        },
        {
          label: "Diagnosis of multiple sclerosis: 2017 revisions of the McDonald criteria",
          url: "https://www.thelancet.com/journals/laneur/article/PIIS1474-4422(17)30470-2/fulltext",
          publisher: "The Lancet Neurology (Thompson et al.)",
          year: 2018,
        },
      ],
      tags: ["diagnosis", "lumbar-puncture", "csf", "oligoclonal-bands", "kappa-free-light-chains"],
    },
    {
      id: "dx-evoked-potentials",
      title: "Evoked potentials",
      summary:
        "Evoked potential tests measure how fast electrical signals travel along nerve pathways in response to a stimulus (such as a checkerboard pattern for vision). Demyelination slows these signals, so a delay can reveal damage — including 'silent' lesions not causing obvious symptoms.",
      detail:
        "Evoked potential (EP) studies record the brain's electrical responses to repeated sensory stimulation, timing how long signals take to travel along specific CNS pathways. Because demyelination slows conduction, a delayed (but preserved) response is a sensitive sign of past demyelination, sometimes in pathways that are not clinically symptomatic — which can help demonstrate dissemination in space. Visual evoked potentials (VEPs), elicited by a reversing checkerboard pattern, are the most useful in MS and can detect prior optic-nerve demyelination even when vision has recovered and the MRI looks normal. Somatosensory and brainstem auditory evoked potentials are used less often. EPs are non-invasive and painless. They have become a smaller part of the diagnostic workup since MRI became dominant, but they retain value in selected cases — for example, providing objective evidence of an additional lesion, or supporting a diagnosis when imaging is equivocal. They also have a role in research and in tracking conduction over time.",
      sources: [
        {
          label: "Multiple sclerosis — Diagnosis and treatment",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/drc-20350274",
          publisher: "Mayo Clinic",
        },
        {
          label: "Multiple Sclerosis (MS)",
          url: "https://www.ninds.nih.gov/health-information/disorders/multiple-sclerosis-ms",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["diagnosis", "evoked-potentials", "vep", "conduction"],
    },
    {
      id: "dx-differential-mimics",
      title: "MS mimics and the differential diagnosis",
      summary:
        "Many conditions can resemble MS — other inflammatory diseases (NMOSD, MOGAD, sarcoidosis, lupus), infections, vitamin B12 deficiency, migraine, small-vessel disease, and genetic disorders. 'Red flag' features that are atypical for MS should prompt a search for an alternative diagnosis.",
      detail:
        "Because MS symptoms and MRI white-matter spots are nonspecific, a careful differential diagnosis is essential. Important mimics include other autoimmune demyelinating diseases — neuromyelitis optica spectrum disorder (NMOSD) and MOG antibody-associated disease (MOGAD), which are distinct conditions treated differently — as well as systemic inflammatory diseases (neurosarcoidosis, systemic lupus erythematosus, Sjögren's, Behçet's, vasculitis), infections (Lyme disease, syphilis, HIV, progressive multifocal leukoencephalopathy), metabolic and nutritional disorders (vitamin B12 deficiency, copper deficiency), cerebral small-vessel disease and migraine (common causes of nonspecific white-matter spots), and genetic conditions (such as CADASIL, leukodystrophies, and hereditary spastic paraplegia, which can mimic progressive MS). Clinicians watch for 'red flags' that are unusual for MS — a normal brain MRI, absent oligoclonal bands, very symmetric or relentlessly progressive disease from onset, prominent systemic features, or a lack of dissemination in space and time — which should trigger reconsideration and additional testing (blood tests, including aquaporin-4 and MOG antibodies). Getting the differential right protects people from both missed diagnoses and the harms of being wrongly treated for MS.",
      sources: [
        {
          label: "Multiple sclerosis — Diagnosis and treatment",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/drc-20350274",
          publisher: "Mayo Clinic",
        },
        {
          label: "Diagnosis of multiple sclerosis: 2017 revisions of the McDonald criteria",
          url: "https://www.thelancet.com/journals/laneur/article/PIIS1474-4422(17)30470-2/fulltext",
          publisher: "The Lancet Neurology (Thompson et al.)",
          year: 2018,
        },
      ],
      tags: ["diagnosis", "differential", "mimics", "red-flags"],
    },
    {
      id: "dx-nmosd",
      title: "NMOSD (aquaporin-4 antibody disease) — distinct from MS",
      summary:
        "Neuromyelitis optica spectrum disorder is a separate autoimmune disease, usually caused by antibodies against the aquaporin-4 water channel on astrocytes. It causes severe optic neuritis and spinal-cord attacks, and — crucially — some MS drugs can make it worse, so distinguishing it from MS is vital.",
      detail:
        "NMOSD was once thought to be a severe variant of MS but is now recognized as a distinct disease, in most cases driven by IgG autoantibodies against aquaporin-4 (AQP4), a water channel on astrocytes (a different CNS cell type than the oligodendrocytes targeted in MS). It classically causes attacks of optic neuritis (often severe, sometimes affecting both eyes) and longitudinally extensive transverse myelitis (spinal-cord inflammation spanning three or more vertebral segments), as well as certain brainstem syndromes (such as intractable hiccups, nausea, or vomiting). A blood test for AQP4-IgG is central to diagnosis; MRI and spinal-fluid patterns differ from MS (for example, oligoclonal bands are usually absent in NMOSD). The distinction is not academic: attacks in NMOSD tend to be more destructive and recovery less complete, treatment relies on early aggressive immunotherapy and attack prevention with specific agents (including approved drugs such as eculizumab, satralizumab, and inebilizumab), and — critically — several MS disease-modifying therapies (including interferons, natalizumab, and possibly fingolimod) can worsen NMOSD. Testing for AQP4 antibodies in atypical or severe presentations is therefore a key safeguard.",
      sources: [
        {
          label: "Neuromyelitis Optica Spectrum Disorder",
          url: "https://www.ninds.nih.gov/health-information/disorders/neuromyelitis-optica-spectrum-disorder",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
        {
          label: "Multiple sclerosis — Diagnosis and treatment",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/drc-20350274",
          publisher: "Mayo Clinic",
        },
      ],
      tags: ["diagnosis", "nmosd", "aquaporin-4", "optic-neuritis", "transverse-myelitis"],
    },
    {
      id: "dx-mogad",
      title: "MOGAD (MOG antibody-associated disease) — another distinct mimic",
      summary:
        "MOGAD is a separate antibody-mediated demyelinating disease, defined by antibodies against myelin oligodendrocyte glycoprotein. It often causes optic neuritis, myelitis, or ADEM, can be monophasic or relapsing, and — like NMOSD — is treated differently from MS, so antibody testing matters.",
      detail:
        "MOG antibody-associated disease (MOGAD) is a more recently delineated demyelinating disorder defined by serum IgG antibodies against myelin oligodendrocyte glycoprotein (MOG), a protein on the outer myelin surface. Its presentations overlap with MS and NMOSD but have distinctive features: optic neuritis (frequently bilateral and with optic-disc swelling), transverse myelitis, acute disseminated encephalomyelitis (ADEM, especially in children), and cortical encephalitis with seizures. Roughly half of people with MOGAD follow a monophasic course (a single illness with good recovery), while the rest relapse. MRI and spinal-fluid patterns differ from typical MS, and oligoclonal bands are usually absent or transient. Diagnosis depends on a reliable cell-based assay for MOG-IgG, interpreted with attention to antibody titer and clinical context (low-positive results can be nonspecific). Treatment of acute attacks uses steroids (and sometimes plasma exchange or IVIG), and relapse prevention differs from MS — standard MS disease-modifying therapies are generally not appropriate. Recognizing MOGAD as separate from MS, and from NMOSD, prevents both undertreatment and the inappropriate use of MS drugs.",
      sources: [
        {
          label:
            "Myelin Oligodendrocyte Glycoprotein Antibody-Associated Disease (MOGAD): A Review of Clinical and MRI Features, Diagnosis, and Management",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9247462/",
          publisher: "PMC / NIH (Frontiers in Neurology)",
          year: 2022,
        },
        {
          label: "Neuromyelitis Optica Spectrum Disorder",
          url: "https://www.ninds.nih.gov/health-information/disorders/neuromyelitis-optica-spectrum-disorder",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["diagnosis", "mogad", "mog-antibody", "adem", "optic-neuritis"],
    },
    {
      id: "dx-misdiagnosis",
      title: "The problem of MS misdiagnosis",
      summary:
        "Studies show a meaningful share of people labeled with MS turn out not to have it — often because nonspecific symptoms or incidental MRI spots were over-interpreted, or red flags missed. Misdiagnosis exposes people to unnecessary, risky treatment, so careful, criteria-based evaluation is essential.",
      detail:
        "MS misdiagnosis — both false-positive (labeling someone with MS who does not have it) and, less discussed, delayed diagnosis — is a recognized problem. Research at specialist centers has found that a substantial minority of patients referred with an established MS diagnosis actually had another condition, most commonly migraine, nonspecific or vascular white-matter changes, fibromyalgia, functional neurological disorder, or NMOSD. Common contributors include over-reliance on MRI white-matter spots that are not specific for MS, misapplication of the McDonald criteria (which are meant for typical presentations, not as a checklist applied to atypical ones), and anchoring on an early label. The consequences are serious: people may take disease-modifying drugs for years — with real risks and costs — for a disease they do not have, while the true diagnosis goes untreated. The safeguards are the same ones that make for good diagnosis generally: applying the criteria rigorously, demanding objective evidence of dissemination in space and time, heeding red flags, testing for mimics (including AQP4 and MOG antibodies), and being willing to revisit the diagnosis when the course or response to treatment does not fit.",
      sources: [
        {
          label: "Multiple sclerosis — Diagnosis and treatment",
          url: "https://www.mayoclinic.org/diseases-conditions/multiple-sclerosis/diagnosis-treatment/drc-20350274",
          publisher: "Mayo Clinic",
        },
        {
          label: "Diagnosis of multiple sclerosis: 2017 revisions of the McDonald criteria",
          url: "https://www.thelancet.com/journals/laneur/article/PIIS1474-4422(17)30470-2/fulltext",
          publisher: "The Lancet Neurology (Thompson et al.)",
          year: 2018,
        },
      ],
      tags: ["diagnosis", "misdiagnosis", "overdiagnosis", "red-flags"],
    },
  ],
});
