import type { ImageMetadata } from 'astro';
import { SELF_PAY_RATES } from './selfPayRates';

// Import all staff images
import heatherCornettImg from '../assets/images/staff/heather-cornett.png';
import emeliEvansImg from '../assets/images/staff/emeli-evans.png';
import jonicaDavisImg from '../assets/images/staff/jonica-davis.png';
import tiffanyRoundtreeImg from '../assets/images/staff/tiffany-roundtree.png';
import samanthaRodarte from '../assets/images/staff/samantha-rodarte.png';
import ethanPuckettImg from '../assets/images/staff/ethan-puckett.png';
import taylorPenningtonImg from '../assets/images/staff/taylor-pennington.png';
import eliseVanMeterImg from '../assets/images/staff/elise-vanmeter.jpeg';
import terrillThurmanImg from '../assets/images/staff/terrill-thurman.jpg';

import ashleyPerkinsImg from '../assets/images/staff/ashley-perkins.jpeg';
import sherGlaserImg from '../assets/images/staff/sher-glaser.png';
import charletteVerkampImg from '../assets/images/staff/charlette-verkamp.jpeg';
import danielleMorganImg from '../assets/images/staff/danielle-morgan.jpeg';
import ashleyHaneyImg from '../assets/images/staff/ashley-haney.jpg';
import oliviaWilliamsImg from '../assets/images/staff/olivia-williams.jpg';

/** Broad age buckets for client-facing filtering */
export const AGE_GROUPS = ["Child (3–11)", "Teen (12–17)", "Adult (18–64)", "Older Adult (65+)"] as const;
export type AgeGroup = typeof AGE_GROUPS[number];

/** High-level service categories for the matcher filter */
export const SERVICE_CATEGORIES = ["Therapy", "Psychological Testing", "Medication Management"] as const;
export type ServiceCategory = typeof SERVICE_CATEGORIES[number];

export type AvailabilityStatus = "open" | "waitlist" | "closed";

export interface Provider {
  name: string;
  slug: string;
  spec: string;
  image: ImageMetadata;
  name_with_education: string;
  credential: string;
  services_offered: string[];
  /** Broad service categories used for the matcher filter */
  service_categories: ServiceCategory[];
  out_of_pocket_rates: Record<string, string>;
  states_served: string[];
  ins: string[];
  wait_times: Record<string, string>;
  /** Age groups this provider sees */
  age_groups: AgeGroup[];
  /** Shortest human-readable wait (displayed on the card availability badge) */
  availability_note: string;
  /** Traffic-light status driving the badge colour */
  availability_status: AvailabilityStatus;
  /** SimplePractice / intake contact URL */
  contact_url: string;
}

export interface StaffMember {
  name: string;
  slug: string;
  spec: string;
  image: ImageMetadata;
}

export const providers: Provider[] = [
  {
    name: 'Heather Cornett',
    slug: 'heather-cornett',
    spec: 'Psychological and Psychoeducational Assessments',
    image: heatherCornettImg,
    name_with_education: 'Heather Cornett, PhD',
    credential: 'LP',
    service_categories: ['Psychological Testing'],
    services_offered: ['Psychological evaluations', 'Autism Testing', 'ADHD Testing', 'Dyslexia testing *', 'Personality Evaluations', 'IQ testing', 'Guardianship evaluations *', 'Disability evaluations*', 'Adoption evaluations *', 'ESA evaluation *'],
    out_of_pocket_rates: { testing_standard: SELF_PAY_RATES.psychologicalEvaluation, testing_dyslexia: SELF_PAY_RATES.psychoeducationalEvaluation, esa_evaluation: '$300', guardianship_evaluation: '$500', disability_evaluation: '$1,000+', adoption_evaluation: '$1,500' },
    states_served: ['Ohio', 'Kentucky', 'New Mexico', 'Indiana', 'Tennessee', 'PSYPACT states'],
    ins: ['Tricare', 'Medicare', 'Ambetter', 'UHC', 'Medicaid', 'Aetna', 'Cigna', 'UMR', 'Humana', 'Passport', 'Anthem'],
    wait_times: { testing_insurance: '24 weeks', testing_out_of_pocket: '3 weeks' },
    age_groups: ['Child (3–11)', 'Teen (12–17)', 'Adult (18–64)', 'Older Adult (65+)'],
    availability_note: 'Testing (self-pay): 3 weeks · Testing (insurance): 24 weeks',
    availability_status: 'waitlist',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  {
    name: 'Sher Glaser',
    slug: 'sher-glaser',
    spec: 'Medication Management · Adults',
    image: sherGlaserImg,
    name_with_education: 'Sher Glaser, MSN',
    credential: 'PMHNP-BC',
    service_categories: ['Medication Management'],
    services_offered: ['Medication Management'],
    out_of_pocket_rates: { medication_intake: SELF_PAY_RATES.intake, medication_followup: SELF_PAY_RATES.mm_followup },
    states_served: ['Kentucky'],
    ins: ['Traditional Medicaid', 'Aetna', 'Anthem', 'Cigna', 'Medicare'],
    wait_times: { medication_management: 'Immediate openings' },
    age_groups: ['Teen (12–17)', 'Adult (18–64)', 'Older Adult (65+)'],
    availability_note: 'Immediate openings',
    availability_status: 'open',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  {
    name: 'Charlette Verkamp',
    slug: 'charlette-verkamp',
    spec: 'Virtual Medication Management · Ages 3+',
    image: charletteVerkampImg,
    name_with_education: 'Charlette Verkamp, MSN',
    credential: 'PMHNP-BC',
    service_categories: ['Medication Management'],
    services_offered: [
      'Virtual Medication Management',
      'ADHD',
      'Mood Disorders',
      'Anxiety',
      'Trauma-Related Conditions',
      'Autism Spectrum Disorder',
    ],
    out_of_pocket_rates: { medication_intake: SELF_PAY_RATES.intake, medication_followup: SELF_PAY_RATES.mm_followup },
    states_served: ['Kentucky'],
    ins: ['Insurance participation pending verification'],
    wait_times: { medication_management: 'Immediate openings' },
    age_groups: ['Child (3–11)', 'Teen (12–17)', 'Adult (18–64)', 'Older Adult (65+)'],
    availability_note: 'Immediate openings',
    availability_status: 'open',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  {
    name: 'Danielle Morgan',
    slug: 'danielle-morgan',
    spec: 'Neuro-Affirming Therapy for Older Teens & Adults',
    image: danielleMorganImg,
    name_with_education: 'Danielle Morgan, MSW',
    credential: 'LCSW',
    service_categories: ['Therapy'],
    services_offered: [
      'Neuro-Affirming Therapy',
      'Older Teen Individual Therapy (15+)',
      'Adult Individual Therapy',
      'Identity Exploration',
      'ADHD & Autism Support',
      'Couples Counseling (self-pay)',
      'LGBTQIA+ Affirming Therapy',
      'Kink-Informed Therapy',
    ],
    out_of_pocket_rates: {
      therapy: SELF_PAY_RATES.therapy,
      couples: SELF_PAY_RATES.couplesCounseling,
      intensive_90: SELF_PAY_RATES.intensive90,
    },
    states_served: ['Kentucky'],
    ins: ['Medicaid', 'Aetna', 'UHC Community', 'Humana', 'Passport', 'Cigna', 'Anthem', 'Wellcare'],
    wait_times: { therapy: '3 weeks', couples: 'Immediate openings (self-pay)' },
    age_groups: ['Teen (12–17)', 'Adult (18–64)', 'Older Adult (65+)'],
    availability_note: 'Therapy: 3 weeks · Couples: Immediate openings (self-pay)',
    availability_status: 'open',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  {
    name: 'Emeli Evans',
    slug: 'emeli-evans',
    spec: 'Psychological Assessments & PDA Profile',
    image: emeliEvansImg,
    name_with_education: 'Emeli Evans, MS',
    credential: 'LPA',
    service_categories: ['Psychological Testing', 'Therapy'],
    services_offered: ['Autism Testing', 'ADHD Testing', 'Dyslexia testing *', 'Psychological evaluations', 'Personality Evaluations', 'IQ testing', 'Therapy', 'Intimacy Therapy *'],
    out_of_pocket_rates: { testing_standard: SELF_PAY_RATES.psychologicalEvaluation, testing_dyslexia: SELF_PAY_RATES.psychoeducationalEvaluation, therapy: SELF_PAY_RATES.therapy },
    states_served: ['Kentucky'],
    ins: ['Medicaid', 'Aetna', 'UHC Community', 'Humana', 'Passport', 'Cigna', 'Anthem', 'Wellcare'],
    wait_times: { testing_insurance: '20 weeks', testing_out_of_pocket: '4 weeks', therapy: '20 weeks' },
    age_groups: ['Teen (12–17)', 'Adult (18–64)', 'Older Adult (65+)'],
    availability_note: 'Therapy: 20 weeks · Testing (self-pay): 4 weeks',
    availability_status: 'waitlist',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  {
    name: 'Jonica Davis',
    slug: 'jonica-davis',
    spec: 'Therapy for Adults',
    image: jonicaDavisImg,
    name_with_education: 'Jonica Davis, Psy.D.',
    credential: 'T-LP',
    service_categories: ['Therapy', 'Psychological Testing'],
    services_offered: ['Therapy', 'Autism Testing', 'ADHD Testing', 'Dyslexia testing *', 'Personality Evaluations', 'IQ testing'],
    out_of_pocket_rates: { testing_standard: SELF_PAY_RATES.psychologicalEvaluation, testing_dyslexia: SELF_PAY_RATES.psychoeducationalEvaluation, therapy: SELF_PAY_RATES.therapy },
    states_served: ['Kentucky'],
    ins: ['Medicaid', 'Aetna', 'UHC Community', 'Humana', 'Passport', 'Cigna', 'Anthem', 'Wellcare'],
    wait_times: { testing_insurance: '16 weeks', testing_out_of_pocket: '5 weeks', therapy: '6 weeks' },
    age_groups: ['Adult (18–64)', 'Older Adult (65+)'],
    availability_note: 'Therapy: 6 weeks',
    availability_status: 'waitlist',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  {
    name: 'Ethan Puckett',
    slug: 'ethan-puckett',
    spec: 'Child Therapy & Psychoeducational Assessments',
    image: ethanPuckettImg,
    name_with_education: 'Ethan Puckett, Psy.D.',
    credential: 'LPA',
    service_categories: ['Therapy', 'Psychological Testing'],
    services_offered: ['Therapy', 'Autism Testing', 'ADHD Testing', 'Dyslexia testing *', 'Personality Evaluations', 'IQ testing', 'Psychological evaluations'],
    out_of_pocket_rates: { therapy: SELF_PAY_RATES.therapy, testing_standard: SELF_PAY_RATES.psychologicalEvaluation, testing_dyslexia: SELF_PAY_RATES.psychoeducationalEvaluation },
    states_served: ['Kentucky'],
    ins: ['Medicaid', 'Aetna', 'UHC Community', 'Humana', 'Passport', 'Cigna', 'Anthem', 'Wellcare'],
    wait_times: { therapy: '8 weeks', testing_insurance: '12 weeks', testing_out_of_pocket: '3 weeks' },
    age_groups: ['Child (3–11)', 'Teen (12–17)', 'Adult (18–64)'],
    availability_note: 'Therapy: 8 weeks · Testing (self-pay): 3 weeks',
    availability_status: 'waitlist',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  {
    name: 'Tiffany Roundtree',
    slug: 'tiffany-roundtree',
    spec: 'Therapy for Adolescents & Adults',
    image: tiffanyRoundtreeImg,
    name_with_education: 'Tiffany Roundtree, MA.Ed',
    credential: 'LPCA',
    service_categories: ['Therapy'],
    services_offered: ['Therapy'],
    out_of_pocket_rates: { therapy: SELF_PAY_RATES.therapy },
    states_served: ['Kentucky'],
    ins: ['Medicaid', 'Aetna', 'UHC Community', 'Humana', 'Passport', 'Cigna', 'Anthem', 'Wellcare'],
    wait_times: { therapy: '3 weeks' },
    age_groups: ['Teen (12–17)', 'Adult (18–64)', 'Older Adult (65+)'],
    availability_note: 'Therapy: 3 weeks',
    availability_status: 'waitlist',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  {
    name: 'Taylor Pennington',
    slug: 'taylor-pennington',
    spec: 'Psychological Assessments for All Ages',
    image: taylorPenningtonImg,
    name_with_education: 'Taylor Pennington, MS',
    credential: 'T-LPA',
    service_categories: ['Psychological Testing'],
    services_offered: ['Psychological and Psychoeducational Testing (All Ages)'],
    out_of_pocket_rates: { testing_standard: SELF_PAY_RATES.psychologicalEvaluation },
    states_served: ['Kentucky'],
    ins: ['Medicaid', 'Aetna', 'UHC Community', 'Humana', 'Passport', 'Cigna', 'Anthem', 'Wellcare'],
    wait_times: { testing_insurance: '20 weeks', testing_out_of_pocket: '3 weeks' },
    age_groups: ['Child (3–11)', 'Teen (12–17)', 'Adult (18–64)', 'Older Adult (65+)'],
    availability_note: 'Testing (self-pay): 3 weeks',
    availability_status: 'waitlist',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  {
    name: 'Terrill Thurman',
    slug: 'terrill-thurman',
    spec: 'Medication Management · Late Teens & Adults',
    image: terrillThurmanImg,
    name_with_education: 'Terrill Thurman, MSN',
    credential: 'APRN, PMHNP-BC',
    service_categories: ['Medication Management'],
    services_offered: ['Psychiatric Evaluations', 'Medication Management', 'ADHD', 'Anxiety', 'Depression'],
    out_of_pocket_rates: { medication_intake: SELF_PAY_RATES.intake, medication_followup: SELF_PAY_RATES.mm_followup },
    states_served: ['Kentucky'],
    ins: ['Insurance participation pending verification'],
    wait_times: { medication_management: 'Immediate openings' },
    age_groups: ['Teen (12–17)', 'Adult (18–64)', 'Older Adult (65+)'],
    availability_note: 'Immediate openings',
    availability_status: 'open',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  {
    name: 'Elise Van Meter',
    slug: 'elise-vanmeter',
    spec: 'Therapy & Adult Psychological Assessments',
    image: eliseVanMeterImg,
    name_with_education: 'Elise Van Meter, MA',
    credential: 'LPA',
    service_categories: ['Therapy', 'Psychological Testing'],
    services_offered: ['Therapy (Adolescents & Adults)', 'Autism Testing (Adults)', 'ADHD Testing (Adults)', 'Personality Evaluations'],
    out_of_pocket_rates: { therapy: SELF_PAY_RATES.therapy, testing_standard: SELF_PAY_RATES.psychologicalEvaluation },
    states_served: ['Kentucky'],
    ins: ['Medicaid', 'Aetna', 'UHC Community', 'Humana', 'Passport', 'Cigna', 'Anthem', 'Wellcare'],
    wait_times: { therapy: '6 weeks', testing_insurance: '16 weeks', testing_out_of_pocket: '3 weeks' },
    age_groups: ['Teen (12–17)', 'Adult (18–64)', 'Older Adult (65+)'],
    availability_note: 'Therapy: 6 weeks',
    availability_status: 'waitlist',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  {
    name: 'Ashley Haney',
    slug: 'ashley-haney',
    spec: 'Child, Teen & Young Adult Therapy · Ages 8+',
    image: ashleyHaneyImg,
    name_with_education: 'Ashley Haney, MSW',
    credential: 'CSW',
    service_categories: ['Therapy'],
    services_offered: [
      'Child & Teen Individual Therapy',
      'Family Therapy',
      'Cognitive Behavioral Therapy',
      'Trauma-Focused CBT',
      'Motivational Interviewing',
      'Trauma-Informed Therapy',
      'Coping & Emotional Regulation',
      'Anxiety & Depression Support',
      'ADHD-Related Challenges',
      'Support for Chronic Illness',
      'LGBTQIA+ Affirming Therapy',
    ],
    out_of_pocket_rates: { therapy: SELF_PAY_RATES.therapy },
    states_served: ['Kentucky'],
    ins: ['Medicaid', 'Aetna', 'Humana', 'Passport', 'Cigna', 'Anthem', 'Wellcare'],
    wait_times: { therapy: 'Immediate openings' },
    age_groups: ['Child (3–11)', 'Teen (12–17)', 'Adult (18–64)'],
    availability_note: 'Immediate openings',
    availability_status: 'open',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  {
    name: 'Olivia Williams',
    slug: 'olivia-williams',
    spec: 'Psychological & Psychoeducational Assessments · All Ages',
    image: oliviaWilliamsImg,
    name_with_education: 'Olivia Williams, PhD',
    credential: 'LPA',
    service_categories: ['Psychological Testing'],
    services_offered: [
      'Psychological Evaluations (All Ages)',
      'Psychoeducational Testing (All Ages)',
      'Autism Testing',
      'ADHD Testing',
      'Dyslexia Testing',
      'Personality Evaluations',
      'IQ Testing',
    ],
    out_of_pocket_rates: {
      testing_standard: SELF_PAY_RATES.psychologicalEvaluation,
      testing_dyslexia: SELF_PAY_RATES.psychoeducationalEvaluation,
    },
    states_served: ['Kentucky'],
    ins: ['Medicaid', 'Aetna', 'UHC Community', 'Humana', 'Passport', 'Cigna', 'Anthem', 'Wellcare'],
    wait_times: { testing_insurance: '4 weeks', testing_out_of_pocket: '4 weeks' },
    age_groups: ['Child (3–11)', 'Teen (12–17)', 'Adult (18–64)', 'Older Adult (65+)'],
    availability_note: 'Testing (insurance & self-pay): 4 weeks',
    availability_status: 'waitlist',
    contact_url: 'https://twilightpsychology.clientsecure.me/contact-widget',
  },
  
];

export const staff: StaffMember[] = [
  { name: 'Samantha Rodarte', slug: 'samantha-rodarte', spec: 'Practice Manager', image: samanthaRodarte },
  { name: 'Ashley Perkins', slug: 'ashley-perkins', spec: 'Intake Coordinator', image: ashleyPerkinsImg },
];
