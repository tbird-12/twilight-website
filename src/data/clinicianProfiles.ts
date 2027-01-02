import {
  MAIN_OFFICE_CITY_STATE_ZIP,
  MAIN_OFFICE_STREET_ADDRESS,
  PHONE_NUMBER,
  WIDGET_LINK,
} from "./resource";
import { providers } from "./staff";
import type { Provider } from "./staff";

export interface ClinicianContentBlock {
  type: "paragraphs" | "quote";
  title?: string;
  paragraphs?: string[];
  quote?: string;
  variant?: "soft" | "accent";
}

export interface ClinicianCardItem {
  title: string;
  subtitle?: string;
  meta?: string;
}

export interface ClinicianDetailCard {
  title: string;
  eyebrow?: string;
  body?: string[];
  items?: ClinicianCardItem[];
  variant?: "soft" | "surface" | "surface-2";
  columnSpan?: 1 | 2;
}

export interface ClinicianActionStat {
  label: string;
  value: string;
  subdued?: boolean;
}

export interface ClinicianActionPanel {
  title: string;
  eyebrow?: string;
  description?: string;
  note?: string;
  items?: ClinicianActionStat[];
  ctaLabel?: string;
  ctaHref?: string;
  variant?: "accent" | "surface";
  watermark?: string;
}

export interface ClinicianProfile {
  slug: string;
  pageTitle: string;
  pageDescription: string;
  jobTitle: string;
  badge: string;
  headingPrimary: string;
  headingAccent: string;
  intro?: string;
  specialties: string[];
  contentBlocks: ClinicianContentBlock[];
  detailCards?: ClinicianDetailCard[];
  sidebarCards?: ClinicianDetailCard[];
  primaryPanel?: ClinicianActionPanel;
  secondaryPanel?: ClinicianActionPanel;
}

export interface ClinicianPageData {
  profile: ClinicianProfile;
  provider: Provider;
}

const requestAppointmentPhoneHref = `tel:${PHONE_NUMBER}`;

export const clinicianProfiles: ClinicianProfile[] = [
  {
    slug: "heather-cornett",
    pageTitle: "Dr. Heather Cornett, PhD | PSYPACT Psychologist — KY & 40+ States",
    pageDescription:
      "Dr. Heather Cornett, PhD is the founder and licensed psychologist at Twilight Psychology, providing neuro-affirming psychological evaluations in-person in Lexington, KY and via PSYPACT telehealth in 40+ states nationwide.",
    jobTitle: "Founder and Licensed Psychologist",
    badge: "Founder & Licensed Psychologist",
    headingPrimary: "Heather Cornett,",
    headingAccent: "Ph.D., L.P., HSP.",
    intro:
      "Specializing in comprehensive psychological evaluations for high-masking neurodivergent adults and complex diagnostic clarification.",
    specialties: [
      "High-Masking Autism & ADHD",
      "Learning Disability Evaluations",
      "Personality Disorders (BPD/SPMI)",
      "Guardianship & Disability Claims",
      "PSYPACT Telehealth (40+ States)",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "A Neuro-Affirming Approach to Clarity.",
        paragraphs: [
          "Hello! I am a Licensed Psychologist and the founder of Twilight Psychology. My clinical expertise lies in working with individuals who have often been overlooked or misdiagnosed—particularly those who have learned to mask behaviors to fit into neurotypical environments.",
          "Whether you are an adult seeking answers about neurodivergence for the first time, or a parent navigating a complex learning disability, I provide a thorough, evidence-based, and compassionate evaluation process. I have extensive experience working with SPMI (Bipolar, Borderline, Schizophrenia) populations, and I understand how personality disorders can sometimes overshadow or mask neurodivergent traits."
        ],
      },
      {
        type: "quote",
        quote:
          "We do not just test using a checklist of concerns; we test with an intention to understand the person beyond the measures. My goal is to ensure you feel heard, understood, and empowered during our sessions.",
        variant: "accent",
      },
      {
        type: "paragraphs",
        paragraphs: [
          "Beyond my clinical work, I have served as an Assistant Professor of Psychology for three years and hold a PSYPACT certificate, allowing me to provide psychological services via telehealth to clients in over 40 states. I've served on the Ethics Committee for the Kentucky Psychological Association and am honored to serve on the Kentucky Board of Examiners of Psychology.",
        ],
      },
    ],
    sidebarCards: [
      {
        title: "Education & Credentials",
        eyebrow: "Background",
        variant: "soft",
        items: [
          {
            title: "Ph.D. in Counseling Psychology",
            subtitle: "Texas Woman's University",
            meta: "2019",
          },
          {
            title: "M.S. in Counseling Psychology",
            subtitle: "University of Kentucky",
            meta: "2014",
          },
          {
            title: "APA-Accredited Internship",
            subtitle: "Wichita Collaborative (WCPIP)",
            meta: "Wichita, KS",
          },
        ],
      },
      {
        title: "Outside the Clinic",
        variant: "surface-2",
        body: [
          "When I am not in the office, you will likely find me diving into a true crime documentary, playing video games, or spending time with my large orange tabby cat. I am a dedicated BIPOC and LGBTQ+ ally.",
        ],
      },
    ],
    primaryPanel: {
      title: "Current Availability",
      description:
        "Dr. Cornett provides evaluations for ages 2 and up in Lexington, KY and nationwide for adults via PSYPACT telehealth authority (40+ states).",
      items: [
        { label: "Self-Pay Evaluations", value: "3 weeks" },
        { label: "Insurance Evaluations", value: "24 weeks" },
        { label: "Individual Therapy", value: "Waitlist Only", subdued: true },
      ],
      ctaLabel: "Schedule an Intake",
      ctaHref: WIDGET_LINK,
      variant: "surface",
      watermark: "PSYPACT",
    },
    secondaryPanel: {
      eyebrow: "From the Blog",
      title: "Autism Evaluations in Lexington, KY",
      description:
        "What autism evaluation involves at Twilight Psychology, including high-masking adults, AuDHD presentations, and the full diagnostic process.",
      ctaLabel: "Read the post",
      ctaHref: "/blog/clinical/autism-evaluation-lexington-ky",
      variant: "surface",
    },
  },
  {
    slug: "emeli-evans",
    pageTitle: "Emeli Evans, LPA | Therapy & Assessments",
    pageDescription:
      "Emeli Evans, LPA — Twilight Psychology clinician providing neuro-affirming therapy and assessments for neurodivergent clients in Kentucky.",
    jobTitle: "Licensed Psychological Associate",
    badge: "Psychological Associate",
    headingPrimary: "Emeli Evans,",
    headingAccent: "M.S., LPA.",
    specialties: [
      "AuDHD Identity",
      "PDA (Pathological Demand Avoidance)",
      "High-Masking Support",
      "LGBTQ+ Affirming",
      "Neuro-Affirming Therapy",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "Lived Experience meets Clinical Expertise.",
        paragraphs: [
          "As an AuDHD person myself, I am passionate about helping neurodiverse kids, adolescents, and adults find their identity. I take a neuro-affirming approach to both assessment and therapy, moving away from stereotypical views of autism.",
          "I specialize in identifying Pathological Demand Avoidance and working with high-masking individuals. My goal is to support clients in unmasking and advocating for their sensory and regulation needs.",
          "Families and adults often come to me after years of feeling misunderstood by more traditional approaches. I focus on making the evaluation or therapy process collaborative, validating, and practical so clients leave with language, recommendations, and next steps that genuinely fit their day-to-day life.",
          "Many of my clients also find that technology — text-based communication, asynchronous interaction, or digital tools — meaningfully reduces the social pressure of traditional face-to-face demands. That is an entirely valid way of moving through the world, and it is something we can explore and support together without judgment.",
        ],
      },
      {
        type: "quote",
        quote:
          "I am passionate about fostering understanding of the autism spectrum and promoting neuroaffirmative practices among other professionals.",
        variant: "accent",
      },
    ],
    primaryPanel: {
      eyebrow: "Availability",
      title: "Therapy: 20 Weeks",
      description:
        "Emeli offers neuro-affirming therapy and assessment services for neurodivergent teens and adults in Kentucky.",
      items: [
        { label: "Therapy", value: "20 weeks" },
        { label: "Self-Pay Testing", value: "4 weeks" },
        { label: "Insurance Testing", value: "20 weeks" },
      ],
      ctaLabel: "Schedule an Intake",
      ctaHref: WIDGET_LINK,
      variant: "surface",
    },
    secondaryPanel: {
      eyebrow: "From the Blog",
      title: "Autism Evaluation in Lexington, KY",
      description:
        "What autism evaluation involves at Twilight Psychology, including high-masking adults, AuDHD presentations, and the ADOS-2 diagnostic process.",
      ctaLabel: "Read the post",
      ctaHref: "/blog/clinical/autism-evaluation-lexington-ky",
      variant: "surface",
    },
  },

  {
    slug: "jonica-davis",
    pageTitle: "Dr.Jonica Davis, T-LP | Neuro-Affirming Therapy",
    pageDescription:
      "Jonica Davis, Psy.D., T-LP — Twilight Psychology clinician offering neuro-affirming therapy and assessment support for adults and families in Kentucky.",

    jobTitle: "Psychologist",
    badge: "Temporary Licensed Psychologist",
    headingPrimary: "Jonica",
    headingAccent: "Davis, Psy.D., T-LP",
    intro:
      "Providing neuro-affirming therapy for adults navigating neurodivergent identities, modern relationship challenges, and the quieter struggles that don't always have an easy name.",
    specialties: [
      "Neuro-Affirming Therapy",
      "Autism & ADHD Support",
      "Adult Therapy",
      "AI & Technology Reliance",
      "Identity Exploration",
      "Family Systems",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "A space to figure things out.",
        paragraphs: [
          "Jonica is currently completing her postdoctoral fellowship under the supervision of Dr. Heather Cornett, PhD. She earned her Psy.D. in Counseling Psychology from Radford University and completed her Master of Science in Counseling Psychology at the University of Kentucky.",
          "She is passionate about working with adults who identify as neurodiverse — particularly those navigating the unique challenges that come with living in a world that wasn't quite designed with them in mind. That includes everything from masking and identity confusion to more contemporary struggles like dependency on AI, parasocial relationships, and the quiet exhaustion of performing connection without ever feeling truly seen.",
        ],
      },
      {
        type: "quote",
        quote:
          "A lot of my clients come in carrying things that are hard to explain to other people — patterns that make complete sense once we look at them together.",
        variant: "soft",
      },
      {
        type: "paragraphs",
        title: "Technology, AI, and reduced social pressure — a judgment-free space.",
        paragraphs: [
          "Jonica works without judgment with clients who rely on technology and AI tools in their daily lives — whether for communication, social connection, creative output, or navigating a world that can feel overwhelming in person. For many neurodivergent individuals, technology offers reduced social pressure, predictable responses, and environments where they feel genuinely in control. That is not a problem to fix; it is a strategy to understand together.",
          "Whether your reliance on AI feels useful, confusing, or hard to explain to the people around you, this is a space where it makes complete sense.",
        ],
      },
      {
        type: "paragraphs",
        title: "Working through the patterns beneath the surface.",
        paragraphs: [
          "Jonica enjoys working with adults who are ready to explore the behaviors and relationships that underlie their current challenges.",
          "She also enjoys working with clients who want to examine how anti-fat bias or body image has shaped their sense of self.",
          "Her goal is simply to offer a safe, affirming, and genuinely curious place to process whatever is going on — without judgment and without having to explain yourself from scratch.",
        ],
      },
    ],
    sidebarCards: [
      {
        title: "Primary Office",
        eyebrow: "Location",
        variant: "soft",
        body: [MAIN_OFFICE_STREET_ADDRESS, MAIN_OFFICE_CITY_STATE_ZIP],
      },
      {
        title: "Education",
        eyebrow: "Training",
        variant: "surface-2",
        items: [
          {
            title: "Doctor of Psychology (Psy.D.) in Counseling Psychology, Radford University",
          },
          {
            title: "Master of Science (M.S.) in Counseling Psychology, University of Kentucky",
          },
        ],

      },
    ],
    secondaryPanel: {
      title: "Ready to Get Started?",
      description:
        "Learn what to expect at your first appointment and get all the information you need as a new client.",
      ctaLabel: "New Client Information",
      ctaHref: "/resources/new-client",
      variant: "surface",
    },
  },
  {
    slug: "tiffany-roundtree",
    pageTitle: "Tiffany Roundtree, LPCA | Child & Adolescent Therapy",
    pageDescription:
      "Tiffany Roundtree, LPCA — Twilight Psychology clinician providing child and adolescent therapy in Kentucky.",
    jobTitle: "Licensed Professional Counselor Associate",
    badge: "Licensed Professional Counselor Associate",
    headingPrimary: "Tiffany",
    headingAccent: "Roundtree, M.A.Ed, M.A., LPCA",
    specialties: [
      "Adolescent Therapy",
      "Parenting Support",
      "Anxiety Disorders",
      "School-Based Advocacy",
      "Developmental Testing",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "Supporting the Next Generation.",
        paragraphs: [
          "I go by Tree. I graduated from Lindsey Wilson College with a Master of Arts in Counseling and am supervised by Delmetria Cayson-Combs, LPCC-S.",
          "My work centers on adolescents and adults navigating the complexities of modern development. I help clients explore how societal norms, family dynamics, and life experiences have shaped their personal stories about self-worth, competence, and authenticity.",
          "I specialize in helping clients deconstruct harmful or limiting beliefs in those stories and rewrite them from a more compassionate and neuroaffirming understanding of themselves.",
        ],
      },
    ],
    primaryPanel: {
      eyebrow: "Availability",
      title: "Therapy: 3 Weeks",
      description:
        "Tiffany is accepting new therapy clients after a 3-week wait.",
      ctaLabel: "Request Appointment",
      ctaHref: requestAppointmentPhoneHref,
      variant: "surface",
    },
    secondaryPanel: {
      title: "First Time Here?",
      description:
        "Learn about our intake process and what to expect as a new client at Twilight Psychology.",
      ctaLabel: "New Client Guide",
      ctaHref: "/resources/new-client",
      variant: "surface",
    },
  },
  {
    slug: "ethan-puckett",
    pageTitle: "Dr. Ethan Puckett, Psy.D., LPA | Child Therapy & Testing",
    pageDescription:
      "Ethan Puckett, Psy.D., LPA — Twilight Psychology clinician providing neuro-affirming therapy for ages 3-18, with strongest fit for ages 7-16, plus psychological and psychoeducational testing in Kentucky under the supervision of Dr. Heather Cornett.",
    jobTitle: "Licensed Psychological Associate",
    badge: "Licensed Psychological Associate",
    headingPrimary: "Ethan",
    headingAccent: "Puckett, Psy.D., LPA.",
    intro:
      "Providing neuro-affirming outpatient therapy for children and adolescents ages 3 to 18, with ideal clinical fit for ages 7 to 16, plus psychological and psychoeducational testing in Kentucky.",
    specialties: [
      "Child Therapy Ages 3-18",
      "Ideal Fit Ages 7-16",
      "Older Teen In-Person & Virtual Therapy",
      "Autism & ADHD Support",
      "Psychological & Psychoeducational Testing",
      "Behavioral, CBT & ACT",
      "School-Based Concerns",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "Neuro-affirming therapy and testing for children and adolescents.",
        paragraphs: [
          "My name is Ethan Puckett. I graduated with my Masters in Applied Psychology from Western Kentucky University and earned my Psy.D. in Clinical Psychology from Western Kentucky University. I am a licensed psychological associate practicing under the supervision of Dr. Heather Cornett.",
          "I have previously worked as an outpatient therapist with individuals and families in a community mental health center, where I completed weekly therapy sessions as well as autism evaluations. I have most recently worked as a school psychologist intern completing many school-based evaluations for learning disabilities, autism, ADHD, and other cognitive, emotional, and behavioral concerns.",
        ],
      },
      {
        type: "quote",
        quote:
          "I help children and adolescents understand not only how to cope with ASD, ADHD, anxiety, depression, trauma, and related challenges, but also how to recognize and accentuate their existing strengths.",
        variant: "accent",
      },
      {
        type: "paragraphs",
        paragraphs: [
          "I specialize in the assessment and treatment of children and adolescents from neurodivergent populations. My ideal client range is 7 to 16, and I also welcome older teens for in-person and virtual therapy sessions. I utilize behavioral, Cognitive Behavioral Therapy (CBT), and Acceptance and Commitment Therapy (ACT) techniques with a person-centered approach to understand each individual and help them become the best version of themselves.",
          "In addition to therapy, I also provide psychological testing and psychoeducational testing, especially when families, schools, and care teams need a clearer picture of learning, attention, autism, or emotional-behavioral functioning.",
        ],
      },
    ],
    sidebarCards: [
      {
        title: "Training & Supervision",
        eyebrow: "Background",
        variant: "soft",
        items: [
          {
            title: "M.A. in Applied Psychology",
            subtitle: "Western Kentucky University",
          },
          {
            title: "Psy.D. in Clinical Psychology",
            subtitle: "Western Kentucky University",
          },
          {
            title: "Supervision",
            subtitle: "Dr. Heather Cornett",
          },
        ],
      },
      {
        title: "Clinical Experience",
        eyebrow: "Focus",
        variant: "surface-2",
        body: [
          "Ethan's background includes community mental health outpatient therapy, autism evaluations, and school-based assessments for learning, attention, and emotional-behavioral concerns. His strongest clinical fit is typically ages 7 to 16, with therapy openings for older teens offered in person and virtually.",
        ],
      },
    ],
    primaryPanel: {
      eyebrow: "Availability",
      title: "Self-Pay Evaluations: 3 Weeks · Therapy: 8 Weeks",
      description:
        "Ethan offers neuro-affirming therapy for ages 3 to 18, with ideal fit for ages 7 to 16, plus in-person and virtual therapy sessions for older teens and testing services in Kentucky.",
      items: [
        { label: "Therapy", value: "8 weeks" },
        { label: "Self-Pay Evaluations", value: "3 weeks" },
        { label: "Older Teen Therapy", value: "In person and virtual" },
      ],
      note:
        "Self-pay evaluations start in 3 weeks. Ethan's therapy waitlist is 8 weeks.",
      ctaLabel: "Schedule an Intake",
      ctaHref: WIDGET_LINK,
      variant: "surface",
    },
    secondaryPanel: {
      eyebrow: "From the Blog",
      title: "Child and Teen Therapy in Lexington, KY",
      description:
        "What therapy looks like for children and adolescents at Twilight Psychology, including modalities and how to get started.",
      ctaLabel: "Read the post",
      ctaHref: "/blog/clinical/child-therapy-lexington-ky",
      variant: "surface",
    },
  },
  {
    slug: "taylor-pennington",
    pageTitle: "Taylor Pennington, MS, T-LPA | Psychological Evaluations — KY",
    pageDescription:
      "Taylor Pennington, MS, T-LPA provides psychological and psychoeducational evaluations for all ages in Kentucky, under Dr. Heather Cornett's supervision.",
    jobTitle: "Temporary Licensed Psychological Associate",
    badge: "Temporary Licensed Psychological Associate",
    headingPrimary: "Taylor",
    headingAccent: "Pennington, MS, T-LPA",
    intro:
      "I provide neuro-affirming psychological evaluations for all ages.",
    specialties: [
      "Psychological & Psychoeducational Testing",
      "Autism, ADHD, & Intellectual Disability Evaluations",
      "Family-Focused Feedback & School Advocacy",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "Accurate assessment, practical recommendations.",
        paragraphs: [
          "My name is Taylor Pennington. I hold a master’s degree in counseling psychology from the University of Louisville and am a temporarily Licensed Psychological Associate practicing under the supervision of Dr. Heather Cornett.",
          "My experience includes school-based mental health services for middle and high school students and outpatient support for individuals with autism, ADHD, and cognitive delays. I have completed evaluations for intellectual disability, autism spectrum disorder, and ADHD.",
          "I aim to provide accurate assessments across the lifespan that open doors to new opportunities and resources. I am passionate about supporting clients and families after a neurodivergent diagnosis and translating findings into practical recommendations.",
        ],
      },
      {
        type: "paragraphs",
        paragraphs: [
          "I offer psychological and psychoeducational evaluations for clients of all ages to help individuals, families, schools, and care teams better understand learning, attention, autism, or emotional-behavioral functioning.",
        ],
      },
    ],
    sidebarCards: [
      {
        title: "Education & Supervision",
        eyebrow: "Background",
        variant: "soft",
        items: [
          {
            title: "M.S. in Counseling Psychology",
            subtitle: "University of Louisville",
          },
          {
            title: "Supervision",
            subtitle: "Supervised by Dr. Heather Cornett, PhD",
          },
        ],
      },
      {
        title: "Ideal Client",
        variant: "surface-2",
        body: [
          "Clients of all ages seeking psychological or psychoeducational evaluation. I also support families navigating neurodivergent diagnoses and school teams seeking clear, actionable recommendations.",
        ],
      },
      {
        title: "Availability",
        eyebrow: "Scheduling",
        variant: "soft",
        body: [
          "Monday: 9:00–4:00 (virtual)",
          "Tuesday: 9:00–4:00 (virtual)",
          "Wednesday: 8:00–5:00 (in person)",
          "Thursday: 8:00–4:00 (in person)",
          "Friday: 9:00–3:00 (virtual)",
        ],
      },
    ],
    primaryPanel: {
      eyebrow: "Services",
      title: "Assessment Availability",
      description:
        "Psychological and psychoeducational evaluations for all ages, with family- and school-facing recommendations.",
      items: [
        { label: "Insurance Assessments", value: "20 weeks" },
        { label: "Self-Pay Assessments", value: "3 weeks" },
      ],
      ctaLabel: "Request Appointment",
      ctaHref: WIDGET_LINK,
      variant: "surface",
    },
  },
  {
    slug: "elise-vanmeter",
    pageTitle: "Jennifer Elise Van Meter, MA, LPA | Therapy & Adult Neurodivergent Assessments — KY",
    pageDescription:
      "Elise Van Meter, MA, LPA — providing neuro-affirming therapy for adolescents and adults plus psychological assessments for neurodivergent adults in Kentucky.",
    jobTitle: "Licensed Psychological Associate",
    badge: "Licensed Psychological Associate",
    headingPrimary: "Jennifer Elise",
    headingAccent: "Van Meter, MA, LPA",
    intro:
      "Providing evidence-based therapy for adolescents and adults and comprehensive psychological assessments for neurodivergent adults in Kentucky.",
    specialties: [
      "Adult Therapy",
      "Adolescent Therapy",
      "Adult Autism & ADHD Assessment",
      "Cognitive Behavioral Therapy (CBT)",
      "Personality Evaluations",
      "High-Masking Neurodivergent Support",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "Evidence-based therapy and comprehensive assessment.",
        paragraphs: [
          "My name is Jennifer Elise Van Meter and I go by Elise. I hold a master's degree in clinical psychology from Western Kentucky University and am currently pursuing my doctorate in applied psychology. I am a licensed psychological associate practicing under the supervision of Dr. Heather Cornett.",
          "Over the past four years, I have provided therapy and assessment services across a range of settings, including private practice and community mental health. My clinical work focuses on supporting neurodivergent adolescents and adults as they navigate identity, relationships, trauma, and daily functioning.",
          "I specialize in comprehensive psychological assessments for adults seeking clarity around autism, ADHD, mood disorders, and personality functioning. My assessments integrate clinical interview, cognitive testing, adaptive measures, and personality inventories to provide diagnostic clarity and actionable recommendations.",
        ],
      },
      {
        type: "quote",
        quote:
          "I believe in meeting clients where they are and providing care that is both affirming and evidence-based.",
        variant: "accent",
      },
      {
        type: "paragraphs",
        paragraphs: [
          "In therapy, I work primarily with adolescents and adults experiencing anxiety, depression, stress, trauma, attention deficits, relationship issues, and the complexities of living as a neurodivergent person in a neurotypical world. I use cognitive-behavioral therapy (CBT) to help clients develop individualized coping strategies, challenge unhelpful thought patterns, and create sustainable change.",
          "Whether you're seeking a diagnostic evaluation to better understand yourself or ongoing therapy to support your mental health, I'm here to provide thoughtful, compassionate, and clinically rigorous care.",
        ],
      },
    ],
    sidebarCards: [
      {
        title: "Education & Supervision",
        eyebrow: "Background",
        variant: "soft",
        items: [
          {
            title: "M.A. in Clinical Psychology",
            subtitle: "Western Kentucky University",
          },
          {
            title: "Psy.D. in Applied Psychology (in progress)",
            subtitle: "Western Kentucky University",
          },
          {
            title: "Supervision",
            subtitle: "Supervised by Dr. Heather Cornett, PhD",
          },
        ],
      },
      {
        title: "Clinical Experience",
        eyebrow: "Focus",
        variant: "surface-2",
        body: [
          "Elise's background includes four years in private practice providing therapy and assessments for neurodivergent adolescents and adults. She has completed assessments for autism spectrum disorder, ADHD, guardianship determination, mood and personality disorders, and learning disabilities.",
        ],
      },
      {
        title: "Ideal Client",
        variant: "soft",
        body: [
          "Adolescents and adults seeking evidence-based therapy for anxiety, depression, trauma, or relationship concerns. Adults seeking diagnostic clarity around autism, ADHD, or personality functioning.",
        ],
      },
    ],
    primaryPanel: {
      eyebrow: "Availability",
      title: "Therapy: 6 Weeks · Self-Pay Testing: 3 Weeks",
      description:
        "Elise offers therapy for adolescents and adults and psychological assessments for neurodivergent adults in Kentucky.",
      items: [
        { label: "Therapy", value: "6 weeks" },
        { label: "Self-Pay Testing", value: "3 weeks" },
        { label: "Insurance Testing", value: "16 weeks" },
      ],
      note:
        "Testing availability varies by insurance status. Contact our intake team to confirm therapy openings.",
      ctaLabel: "Schedule an Intake",
      ctaHref: WIDGET_LINK,
      variant: "surface",
    },
    secondaryPanel: {
      eyebrow: "From the Blog",
      title: "Adult Autism Testing in Kentucky",
      description:
        "What adult autism evaluation involves at Twilight Psychology, including high-masking presentations and the ADOS-2 diagnostic process.",
      ctaLabel: "Read the post",
      ctaHref: "/blog/clinical/adult-autism-testing-kentucky",
      variant: "surface",
    },
  },
  {
    slug: "sher-glaser",
    pageTitle: "Sher Glaser, PMHNP-BC | Medication Management — KY",
    pageDescription:
      "Request medication management with Sher Glaser, PMHNP-BC in Kentucky. She accepts Traditional Medicaid, Aetna, BCBS, Anthem, Cigna, Medicare, and self-pay clients.",
    jobTitle: "Psychiatric Mental Health Nurse Practitioner",
    badge: "Psychiatric Nurse Practitioner",
    headingPrimary: "Sher Glaser,",
    headingAccent: "MSN, APRN, PMHNP-BC",
    intro:
      "Board-certified psychiatric nurse practitioner with 25+ years of clinical experience, specializing in medication management for ADHD, neurodevelopmental conditions, and mood disorders.",
    specialties: [
      "Medication Management",
      "ADHD & Neurodevelopmental Care",
      "Mood & Anxiety Disorders",
      "GeneSight Pharmacogenomic Testing",
      "Telehealth",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "A Deep Clinical Foundation for Psychiatric Care.",
        paragraphs: [
          "With more than 25 years of nursing experience spanning intensive care, interventional radiology, and neurology, I bring a strong medical foundation to psychiatric medication management. That depth of clinical background shapes how I evaluate medications, interpret laboratory findings, and consider the complex interplay between physical and mental health.",
          "My PMHNP training deepened my expertise in psychopharmacology and DSM-5-based diagnosis across a range of conditions, including ADHD, autism, anxiety, depression, bipolar disorder, and personality disorders. I trained alongside behavioral specialists and analysts serving neurodevelopmental and special-needs populations — an experience that informs my patient-centered, collaborative approach at Twilight Psychology.",
          "I have a particular interest in GeneSight pharmacogenomic testing to support individualized medication decisions, and I am committed to careful monitoring of treatment response and side effects so that every patient feels informed and empowered throughout their care.",
        ],
      },
      {
        type: "quote",
        quote:
          "My goal is to meet each patient where they are — listening carefully, prescribing thoughtfully, and building a partnership grounded in shared decision-making.",
        variant: "soft",
      },
    ],
    detailCards: [
      {
        title: "Education & Training",
        eyebrow: "Background",
        variant: "soft",
        items: [
          {
            title: "Master of Science in Nursing (PMHNP)",
            subtitle: "Northern Kentucky University",
          },
          {
            title: "Bachelor of Science in Nursing",
            subtitle: "University of Nebraska Medical Center",
          },
          {
            title: "PMHNP Clinical Training",
            subtitle:
              "Norton Behavioral Health, Lee's Specialty Clinic, Baptist Neurology Associates",
          },
        ],
      },
      {
        title: "Clinical Focus",
        eyebrow: "Care approach",
        variant: "soft",
        items: [
          {
            title:
              "Medication evaluation and ongoing management for ADHD, anxiety, depression, and mood disorders",
          },
          {
            title:
              "Neurodevelopmental and neurodivergent-affirming psychiatric care, including autism-related presentations",
          },
          {
            title:
              "GeneSight pharmacogenomic testing to guide individualized treatment decisions",
          },
        ],
      },
      {
        title: "Care Delivery",
        variant: "surface-2",
        body: [
          "Sher provides telehealth appointments across Kentucky, bringing psychiatric medication management to clients wherever they are. In-person options may be available — contact our office for details.",
        ],
      },
      {
        title: "Safe Prescribing",
        variant: "surface-2",
        body: [
          "At Twilight Psychology, we follow all Drug Enforcement Administration regulations and use Prescription Drug Monitoring Program checks to support safe, informed, individualized care.",
        ],
      },
    ],
    primaryPanel: {
      eyebrow: "Availability",
      title: "Immediate Openings",
      description:
        "Sher is accepting new medication management clients in Kentucky with Traditional Medicaid, Aetna commercial, Anthem or BCBS commercial, Cigna commercial, or Medicare, plus self-pay clients.",
      ctaLabel: "Request Appointment",
      ctaHref: requestAppointmentPhoneHref,
      variant: "surface",
    },
  },
  {
    slug: "charlette-verkamp",
    pageTitle: "Charlette Verkamp, PMHNP-BC | Medication Care — KY",
    pageDescription:
      "Request compassionate virtual medication management with Charlette Verkamp, PMHNP-BC, serving clients ages 3 and up across Kentucky from January 2027.",
    jobTitle: "Psychiatric Mental Health Nurse Practitioner",
    badge: "Virtual Psychiatric Care",
    headingPrimary: "Charlette Verkamp,",
    headingAccent: "MSN, APRN, PMHNP-BC",
    intro:
      "Board-certified psychiatric nurse practitioner providing compassionate virtual medication management for children, teens, and adults across Kentucky.",
    specialties: [
      "Virtual Medication Management",
      "ADHD",
      "Mood & Anxiety Disorders",
      "Trauma-Related Conditions",
      "Autism Spectrum Disorder",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "Compassionate, Collaborative Psychiatric Care.",
        paragraphs: [
          "With more than five years of experience as a Psychiatric Mental Health Nurse Practitioner, Charlette provides patient-centered mental health care for individuals ages 3 and up. Her clinical focus includes ADHD, mood disorders, anxiety, trauma-related conditions, and autism spectrum disorder.",
          "Charlette believes every client deserves to feel heard, understood, and supported. She takes time to listen to each person's experiences and concerns, then works collaboratively on an individualized treatment plan that reflects the client's needs, goals, and preferences.",
          "Her practice is grounded in compassion, empathy, and meeting clients where they are. She aims to create a safe, welcoming, judgment-free environment where clients and families feel empowered, respected, and supported throughout their care.",
        ],
      },
      {
        type: "quote",
        quote:
          "My goal is to create a safe, welcoming, and judgment-free environment where clients and families feel empowered, respected, and supported.",
        variant: "soft",
      },
    ],
    detailCards: [
      {
        title: "Education & Credentials",
        eyebrow: "Background",
        variant: "soft",
        items: [
          {
            title: "Master of Science in Nursing",
            subtitle: "Psychiatric Mental Health Nurse Practitioner",
            meta: "Northern Kentucky University · 2021",
          },
          {
            title: "Bachelor of Science in Nursing",
            subtitle: "Northern Kentucky University · Cum laude · 2018",
          },
          {
            title: "Board Certification",
            subtitle: "ANCC PMHNP",
          },
        ],
      },
      {
        title: "Clinical Focus",
        eyebrow: "Care approach",
        variant: "soft",
        items: [
          {
            title: "Psychiatric evaluation and medication management for ADHD, mood, anxiety, trauma, and autism",
          },
          {
            title: "Individualized care through collaborative treatment planning",
          },
          {
            title: "Virtual appointments for clients located in Kentucky",
          },
        ],
      },
      {
        title: "Care Delivery",
        variant: "surface-2",
        body: [
          "Charlette is licensed as an APRN in Kentucky and Ohio. She provides medication management appointments for clients located in Kentucky, working with ages 3 and up, with parent or caregiver involvement when developmentally and clinically appropriate. Appointment formats vary — contact the office for current scheduling options.",
        ],
      },
      {
        title: "Safe Prescribing",
        variant: "surface-2",
        body: [
          "Charlette holds an active DEA registration and is authorized to prescribe controlled substances, including stimulant medications for ADHD. Medication decisions include careful review of health history, current medications, treatment goals, and relevant laboratory or monitoring needs. Twilight Psychology follows all DEA regulations and uses KASPER checks for safe, individualized care.",
        ],
      },
    ],
    primaryPanel: {
      eyebrow: "Availability",
      title: "Immediate Openings",
      description:
        "Charlette has immediate medication management openings in Kentucky for ages 3 and up, beginning January 2027. Contact the office to confirm insurance participation and schedule your intake.",
      items: [
        { label: "Care", value: "Medication management · Ages 3+" },
        { label: "Start date", value: "January 2027" },
      ],
      ctaLabel: "Request an Intake",
      ctaHref: WIDGET_LINK,
      variant: "surface",
    },
  },
  {
    slug: "danielle-morgan",
    pageTitle: "Danielle Morgan, LCSW | Neuro-Affirming Therapy — KY",
    pageDescription:
      "Danielle Morgan, LCSW offers neuro-affirming therapy in Lexington, KY for older teens and adults navigating identity, ADHD, autism, anxiety, and change.",
    jobTitle: "Licensed Clinical Social Worker",
    badge: "Licensed Clinical Social Worker",
    headingPrimary: "Danielle Morgan,",
    headingAccent: "MSW, LCSW.",
    intro:
      "Neuro-affirming therapy for older teens ages 15+ and adults in Lexington, KY, centered on identity, practical support, self-advocacy, and authentic living.",
    specialties: [
      "Neuro-Affirming Therapy",
      "Older Teen Therapy (15+)",
      "ADHD & Autism Support",
      "Identity Exploration",
      "LGBTQIA+ Affirming Therapy",
      "Adult Couples Counseling",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "Your neurodivergent experience is not a problem to solve.",
        paragraphs: [
          "I believe everyone is the expert of their own experience. My neuro-affirming approach honors difference rather than treating neurodivergence as something that must be corrected. Together, we will set collaborative goals and build supports that fit your identity, communication style, sensory needs, and daily life.",
          "For older teens and adults, I provide practical, person-centered therapy for navigating ADHD or autism, anxiety, depression, PTSD, stress, self-understanding, and major life transitions. We can strengthen self-advocacy, explore identity, and develop strategies without asking you to mask or become someone else.",
        ],
      },
      {
        type: "quote",
        quote:
          "I believe everyone is the expert of their own experience — and that good therapy starts by honoring that truth.",
        variant: "accent",
      },
      {
        type: "paragraphs",
        title: "A flexible structure built around your goals.",
        paragraphs: [
          "Therapy can be structured around concrete goals, skill-building, and day-to-day concerns, or leave room for broader reflection when you are still finding the words for what feels difficult. I use an empowerment-focused, collaborative approach that adapts to the pace and format that help you participate most comfortably.",
          "I also offer LGBTQIA+ affirming care and, for adult clients and couples, relationship, intimacy, non-traditional relationship, and kink-informed support. Those topics are always optional and never the assumed focus of neuro-affirming individual therapy for an older teen.",
        ],
      },
    ],
    sidebarCards: [
      {
        title: "Education & Credentials",
        eyebrow: "Background",
        variant: "soft",
        items: [
          {
            title: "Master of Social Work (MSW)",
            subtitle: "University of Kentucky",
            meta: "2022",
          },
          {
            title: "B.A. in Psychology",
            subtitle: "University of Kentucky",
            meta: "2018",
          },
          {
            title: "Licensed Clinical Social Worker (LCSW)",
            subtitle: "Kentucky",
          },
        ],
      },
      {
        title: "Who Danielle Works With",
        eyebrow: "Ideal Clients",
        variant: "surface-2",
        body: [
          "Older teens ages 15 to 18 and adults of all ages seeking affirming support around neurodivergence, identity, self-advocacy, emotional health, communication, or a recent ADHD or autism diagnosis. Adult clients and couples may also seek relationship, intimacy, or kink-informed care.",
        ],
      },
    ],
    primaryPanel: {
      title: "Individual Therapy & Couples Availability",
      description:
        "Danielle offers neuro-affirming individual therapy for older teens ages 15+ and adults in Lexington, KY, plus self-pay couples counseling for adults.",
      items: [
        { label: "Older Teen & Adult Therapy", value: "3 weeks" },
        { label: "Couples Counseling", value: "Immediate openings · Self-pay" },
      ],
      ctaLabel: "Schedule an Intake",
      ctaHref: WIDGET_LINK,
      variant: "surface",
    },
    secondaryPanel: {
      title: "First Time Here?",
      description:
        "Learn about our intake process and what to expect as a new client at Twilight Psychology.",
      ctaLabel: "New Client Guide",
      ctaHref: "/resources/new-client",
      variant: "surface",
    },
  },
  {
    slug: "terrill-thurman",
    pageTitle: "Terrill Thurman, PMHNP-BC | Psychiatric Care — KY",
    pageDescription:
      "Terrill Thurman, PMHNP-BC brings 18 years of clinical experience to psychiatric evaluations and medication management for teens and adults in Lexington, KY.",
    jobTitle: "Psychiatric Mental Health Nurse Practitioner",
    badge: "Psychiatric Nurse Practitioner",
    headingPrimary: "Terrill Thurman,",
    headingAccent: "MSN, APRN, PMHNP-BC",
    intro:
      "Board-certified psychiatric nurse practitioner with 18 years of clinical experience, specializing in psychiatric evaluations and medication management for late adolescents and adults, with a focus on ADHD, anxiety, and depression.",
    specialties: [
      "Psychiatric Evaluations",
      "Medication Management",
      "ADHD",
      "Anxiety & Depression",
      "Neurodiversity-Affirming Care",
      "LGBTQ+ Affirming Care",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "Care that fits your everyday life.",
        paragraphs: [
          "I'm a board-certified psychiatric mental health nurse practitioner with 18 years of clinical experience. Working in settings from critical care to outpatient psychiatry taught me to listen closely, work through complex medical problems, and pay attention to what's happening in a patient's life outside the exam room. That experience helps me ask better questions and build treatment plans that fit what people are actually dealing with.",
          "When you tell me you're keeping up at work or school, I also want to know what it takes to get through the day and how much energy you have left when you get home. That helps us figure out what you want treatment to make easier — whether that's getting started on tasks, quieting worries enough to sleep, or having more energy for the people and things you care about.",
          "My approach is down-to-earth, neurodiversity-affirming, and LGBTQ+ affirming. We'll talk through your options, what side effects to watch for, and how we'll decide together if the plan is helping. I want you to feel comfortable telling me when something isn't working — including when a plan sounds good in the office but doesn't fit your life.",
        ],
      },
      {
        type: "quote",
        quote:
          "I want you to feel comfortable telling me when something isn't working — including when a plan sounds good in the office but doesn't fit your life.",
        variant: "soft",
      },
    ],
    detailCards: [
      {
        title: "Education & Credentials",
        eyebrow: "Background",
        variant: "soft",
        items: [
          {
            title: "Master of Science in Nursing, PMHNP",
            subtitle: "Northern Kentucky University · 2025",
          },
          {
            title: "Bachelor of Science in Nursing",
            subtitle: "Northern Kentucky University · 2023",
          },
          {
            title: "Associate of Science in Nursing",
            subtitle: "Kentucky State University · 2019",
          },
          {
            title: "Licensure & Certification",
            subtitle: "PMHNP-BC (ANCC); Kentucky APRN-CNP; active DEA registration",
          },
        ],
      },
      {
        title: "Clinical Focus",
        eyebrow: "Care approach",
        variant: "soft",
        items: [
          {
            title:
              "Psychiatric evaluations and medication management for late adolescents and adults",
          },
          {
            title:
              "ADHD, anxiety, depression, and related mood disorders",
          },
          {
            title:
              "Neurodiversity-affirming and LGBTQ+ affirming psychiatric care",
          },
          {
            title:
              "Controlled-substance prescribing with KASPER review and appropriate monitoring",
          },
        ],
      },
      {
        title: "Care Delivery",
        variant: "surface-2",
        body: [
          "Terrill will provide psychiatric evaluations and medication management appointments for late adolescents and adults located in Kentucky. Contact our office for details on appointment format and availability as the February 2027 start date approaches.",
        ],
      },
      {
        title: "Safe Prescribing",
        variant: "surface-2",
        body: [
          "At Twilight Psychology, we follow all Drug Enforcement Administration regulations and use Prescription Drug Monitoring Program (KASPER) checks to support safe, informed, individualized care.",
        ],
      },
    ],
    primaryPanel: {
      eyebrow: "Availability",
      title: "Immediate Openings",
      description:
        "Terrill has immediate openings for psychiatric evaluations and medication management, beginning February 2027. Contact our office to get on the schedule.",
      items: [
        { label: "Service", value: "Psychiatric evaluations & medication management" },
        { label: "Ages served", value: "Late teens & adults" },
        { label: "Start date", value: "February 2027" },
      ],
      ctaLabel: "Get on the Waitlist",
      ctaHref: WIDGET_LINK,
      variant: "surface",
    },
    secondaryPanel: {
      title: "First Time Here?",
      description:
        "Learn about our intake process and what to expect as a new client at Twilight Psychology.",
      ctaLabel: "New Client Guide",
      ctaHref: "/resources/new-client",
      variant: "surface",
    },
  },
  {
    slug: "ashley-haney",
    pageTitle: "Ashley Haney, CSW | Child & Young Adult Therapy — KY",
    pageDescription:
      "Ashley Haney, CSW provides trauma-informed therapy in Lexington, KY for children ages 8+, teens, young adults, and people living with chronic illness.",
    jobTitle: "Clinical Social Worker",
    badge: "Clinical Social Worker",
    headingPrimary: "Ashley Haney,",
    headingAccent: "MSW, CSW.",
    intro:
      "A trauma-informed, strengths-based approach for children ages 8+, teens, young adults, and individuals navigating chronic illness in Lexington, KY.",
    specialties: [
      "Child & Teen Therapy",
      "Young Adult Therapy",
      "Anxiety & Depression",
      "ADHD-Related Challenges",
      "Trauma Support",
      "Chronic Illness",
      "LGBTQIA+ Affirming Therapy",
      "Cognitive Behavioral Therapy",
      "Trauma-Focused CBT",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "A safe, supportive approach for children and families.",
        paragraphs:
          [
            "Hello! I am Ashley Haney, a clinical social worker who believes everyone deserves a safe, welcoming space where they feel heard, understood, and supported. I meet clients where they are, recognize their individual strengths, and work collaboratively toward personal goals.",
            "I provide individual and family therapy for anxiety, depression, trauma, ADHD-related challenges, and the emotional demands of living with chronic illness. As an LGBTQIA+ ally, I offer a respectful environment for clients of varied identities and experiences.",
          ],
      },
      {
        type: "quote",
        quote:
          "Everyone deserves a safe, welcoming space where they feel heard, understood, supported, and empowered throughout their treatment journey.",
        variant: "accent",
      },
      {
        type: "paragraphs",
        title: "Experience supporting children and families.",
        paragraphs:
          [
            "Ashley has experience supporting individuals as they navigate trauma and life's challenges. Her approach may include Cognitive Behavioral Therapy, insight-oriented therapy, motivational interviewing, strength-based therapy, client-centered approaches, and Trauma-Focused CBT techniques.",
            "Ashley also brings extensive experience working with children and families through Kentucky DCBS/CHFS, including home visits, case planning, family team meetings, school and court collaboration, and connections to community resources.",
          ],
      },
    ],
    sidebarCards: [
      {
        title: "Education & Credentials",
        eyebrow: "Background",
        variant: "soft",
        items: [
          {
            title: "Master of Social Work (MSW)",
            subtitle: "University of Kentucky",
            meta: "2022–2024",
          },
          {
            title: "B.A. in Psychology and Sociology",
            subtitle: "University of Kentucky",
            meta: "2017–2020",
          },
          {
            title: "Certified Social Worker (CSW)",
            subtitle: "Kentucky",
          },
          {
            title: "Certificate in Clinical Therapy and Child Welfare",
          },
        ],
      },
      {
        title: "Who Ashley Works With",
        eyebrow: "Ideal Clients",
        variant: "surface-2",
        body:
          [
            "Children ages 8 and older, teens, young adults, and individuals of all ages seeking supportive, trauma-informed therapy for anxiety, depression, trauma, ADHD-related challenges, chronic illness, emotional regulation, or family relationships.",
          ],
      },
    ],
    primaryPanel: {
      title: "Therapy Availability",
      description:
        "Ashley provides individual and family therapy for children ages 8+, teens, and young adults in Lexington, KY.",
      items:
        [
          { label: "Child & Teen Therapy", value: "Immediate openings" },
          { label: "Family Therapy", value: "Immediate openings" },
        ],
      ctaLabel: "Schedule an Intake",
      ctaHref: WIDGET_LINK,
      variant: "surface",
    },
  },
  {
    slug: "olivia-williams",
    pageTitle: "Olivia Williams, PhD, LPCC, LPA | Testing in Kentucky",
    pageDescription:
      "Olivia Williams, PhD, LPCC, LPA provides psychological and psychoeducational testing for all ages in Kentucky, with four-week insurance and self-pay waits.",
    jobTitle: "Licensed Psychological Associate",
    badge: "Part-Time Licensed Psychological Associate",
    headingPrimary: "Olivia Williams,",
    headingAccent: "Ph.D., LPCC, LPA.",
    intro:
      "Part-time psychological and psychoeducational assessments for children, teens, and adults across Kentucky.",
    specialties: [
      "Psychological Evaluations",
      "Psychoeducational Testing",
      "Autism & ADHD Testing",
      "Dyslexia Testing",
      "Personality Evaluations",
      "IQ & Cognitive Testing",
    ],
    contentBlocks: [
      {
        type: "paragraphs",
        title: "Assessment with clarity, warmth, and practical next steps.",
        paragraphs: [
          "Olivia provides psychological and psychoeducational assessments for young children, adolescents, and adults who need a more complete understanding of learning, attention, autism, and related developmental differences.",
          "Her goal is to turn testing into something useful: clear findings, thoughtful interpretation, and recommendations that make sense for real life at home, school, and work.",
          "Olivia values careful listening and a thorough review of developmental history, not just test scores in isolation. Whether a family is seeking school-based support or an adult is looking for diagnostic clarity, she aims to make the process feel respectful, organized, and easy to understand from start to finish.",
        ],
      },
    ],
    sidebarCards: [
      {
        title: "Testing Scope",
        eyebrow: "Part-Time Clinician",
        variant: "soft",
        items: [
          {
            title: "Psychological evaluations",
            subtitle: "All ages",
          },
          {
            title: "Psychoeducational testing",
            subtitle: "Learning, attention, and school-related needs",
          },
          {
            title: "Licensed Psychological Associate",
            subtitle: "Kentucky",
          },
        ],
      },
      {
        title: "Who Olivia Works With",
        eyebrow: "Clinical Fit",
        variant: "surface-2",
        body: [
          "Children, teens, and adults seeking psychological or psychoeducational testing for autism, ADHD, dyslexia, cognitive functioning, personality patterns, learning concerns, or broader diagnostic clarification.",
        ],
      },
    ],
    primaryPanel: {
      title: "Part-Time Testing Availability",
      description:
        "Olivia offers psychological and psychoeducational testing for all ages in Kentucky, with part-time appointments and the same four-week wait for insurance and self-pay referrals.",
      items: [
        { label: "Insurance Testing", value: "4 weeks" },
        { label: "Self-Pay Testing", value: "4 weeks" },
        { label: "Ages", value: "All ages" },
      ],
      ctaLabel: "Request an Evaluation",
      ctaHref: WIDGET_LINK,
      variant: "surface",
    },
  },
];

export function getClinicianPageData(slug: string): ClinicianPageData | undefined {
  const profile = clinicianProfiles.find((entry) => entry.slug === slug);

  if (!profile) {
    return undefined;
  }

  const provider = providers.find((entry) => entry.slug === slug);

  if (!provider) {
    return undefined;
  }

  return { profile, provider };
}
