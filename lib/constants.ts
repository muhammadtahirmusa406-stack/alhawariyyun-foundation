export const FOUNDATION_INFO = {
  name: 'Alhawariyyun Foundation',
  tagline: 'Serving our community with compassion and purpose.',
  mission:
    'Supporting people and communities through education, relief, healthcare, and service.',
} as const;

export const FOUNDATION_CONTACT = {
  email: '',
  phone: '',
  address: '',
} as const;

export const FOUNDATION_BANK_DETAILS = {
  bankName: '',
  accountName: '',
  accountNumber: '',
  currency: 'NGN',
} as const;

export const PROGRAM_CATEGORIES = [
  'Education',
  'Relief',
  'Healthcare',
  'Community',
  'Dawah',
  'Youth',
] as const;

export type ProgramCategory = (typeof PROGRAM_CATEGORIES)[number];

export interface FoundationProgram {
  id: string;
  title: string;
  category: ProgramCategory;
  description: string;
}

export const FOUNDATION_PROGRAMS: FoundationProgram[] = [
  {
    id: 'education',
    title: 'Education',
    category: 'Education',
    description: 'Learning opportunities and educational support for our community.',
  },
  {
    id: 'relief',
    title: 'Relief',
    category: 'Relief',
    description: 'Practical assistance for people facing hardship and emergencies.',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    category: 'Healthcare',
    description: 'Community health initiatives and access to essential care.',
  },
  {
    id: 'community',
    title: 'Community',
    category: 'Community',
    description: 'Programs that strengthen connection, wellbeing, and local support.',
  },
  {
    id: 'dawah',
    title: 'Dawah',
    category: 'Dawah',
    description: 'Resources and activities that support learning and spiritual growth.',
  },
  {
    id: 'youth',
    title: 'Youth',
    category: 'Youth',
    description: 'Positive opportunities, mentoring, and development for young people.',
  },
];

export interface ImpactMetric {
  label: string;
  value: string;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  { label: 'People supported', value: '—' },
  { label: 'Community programs', value: '—' },
  { label: 'Volunteers', value: '—' },
];

export interface GalleryImage {
  src: string;
  alt: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [];

export const DONATION_PRESETS = {
  NGN: [5000, 10000, 25000, 50000],
  USD: [10, 25, 50, 100],
} as const;
