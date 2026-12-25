export interface ServiceLink {
  name: string;
  slug: string;
  desc: string;
  /** Optional URL override — used when a consolidated page replaces individual specialty pages */
  href?: string;
}

export const specialties: ServiceLink[] = [
  { name: 'Learning Disabilities', slug: 'dyslexia-testing', desc: 'Dyslexia, dyscalculia, and learning disability testing with documentation for school and accommodations' },
  { name: 'Psychoeducational Evaluations', slug: 'psychoeducational-evaluations', desc: 'The private specialty school evaluation most practices refer out — for 2e, giftedness, and accommodation-ready documentation' },
  { name: 'PDA Profile', slug: 'pda-profile', desc: 'A rare in-house specialty: demand-avoidant and high-masking autism profiles assessed with clinical depth' },
  { name: 'IEE in Kentucky', slug: 'iee', desc: 'Independent Educational Evaluations for special education advocacy' },
  { name: 'Adoption Evaluations', slug: 'adoption-evaluations', desc: 'Agency-ready adoption evaluations with on-site notarization — domestic and international adoptions accepted', href: '/specialties/documentation-evaluations/#adoption' },
  { name: 'Benefits Evaluations', slug: 'benefits-evaluations', desc: 'Psychological evaluations for private disability benefits applications and employer accommodation requests', href: '/specialties/documentation-evaluations/#benefits' },
  { name: 'Guardianship Evaluations', slug: 'guardianship-evaluations', desc: 'Independent capacity evaluations for guardianship proceedings — young adults and older adults', href: '/specialties/documentation-evaluations/#guardianship' },
  { name: 'ESA Evaluations', slug: 'esa-evaluations', desc: 'Clinician-led emotional support animal evaluations with Fair Housing Act documentation', href: '/specialties/documentation-evaluations/#esa' },
];

export const services: ServiceLink[] = [
  { name: 'Psychological Evaluations', slug: 'psychological-evaluations', desc: 'Specialty-depth evaluations for ADHD, autism, and complex referrals — self-pay reports often in 7 days' },
  { name: 'Autism Testing', slug: 'autism-testing', desc: 'Neuro-affirming autism evaluations including high-masking, PDA-trait, and AuDHD presentations' },
  { name: 'Therapy', slug: 'therapy', desc: 'Neuro-affirming therapy for children age 3+, teens, and adults, often covered by insurance' },
  { name: 'Medication Management', slug: 'medication-management', desc: 'Psychiatric prescribing — including controlled substances for ADHD — with a short current access wait' },
  { name: 'ADHD Testing', slug: 'adhd-testing', desc: 'ADHD evaluations for complex and high-masking presentations, with school documentation available' },
  { name: 'Personality Evaluations', slug: 'personality-profiles', desc: 'Assessments for personality, trauma, and differential diagnosis' },
  { name: 'Telehealth Services', slug: 'telehealth', desc: 'Telehealth psychology, therapy, and evaluations across Kentucky and select additional states' },
  { name: 'Group Therapy', slug: 'group-therapy', desc: 'Neuro-affirming group therapy in Lexington, KY — adult DBT skills group and teen social skills group using D&D. Insurance accepted.' },
];
