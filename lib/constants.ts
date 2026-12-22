export const FOUNDATION_INFO = {
  name: 'Al-Hawariyyun Dutse Islamic Foundation',
  shortName: 'Al-Hawariyyun Foundation',
  foundedYear: 2023,
  foundedAt: 'Masallacin Juma’a, Takur Site, Dutse',
  tagline:
    'Compassionate community service, orphan welfare, and authentic Islamic enlightenment.',
  mission:
    'Founded in 2023 at Masallacin Juma’a in Takur Site, Dutse, the Al-Hawariyyun Dutse Islamic Foundation is dedicated to compassionate community service, orphan welfare, and authentic Islamic enlightenment. We work to uplift youth, parents, and underserved rural communities across Dutse and Jigawa State through structured education, regular preaching gatherings with respected scholars, annual Ramadan lecture series, and monthly Daura training sessions that prepare our outreach teams for impactful village missions.',
} as const;

export const FOUNDATION_CONTACT = {
  email: 'alhawariyyunfoundation8@gmail.com',
  phone: '08164941698, 09116405923',
  phoneHref: '+2349116405923',
  address: "Takur Site Juma'at Mosque, Dutse, Jigawa State, Nigeria",
  secretary: 'Muhammad Tahir Musa',
} as const;

export const FOUNDATION_LEADERSHIP = {
  patronTitle: 'Uban Ƙungiya',
  patronName: 'Hon. Engr. Gambo Shuaibu Mallam',
  patronHonorific: 'Sarkin Shanun Dutse',
  patronRole: 'Honourable Commissioner for Works and Transport, Jigawa State',
  secretaryName: FOUNDATION_CONTACT.secretary,
  secretaryRole: 'Secretary & Primary Contact',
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
    id: 'orphan-care',
    title: 'Orphan Care & Welfare',
    category: 'Relief',
    description:
      'Ongoing humanitarian and welfare support for orphans across Dutse and surrounding areas.',
  },
  {
    id: 'islamic-enlightenment',
    title: 'Islamic Enlightenment & Da’wah',
    category: 'Dawah',
    description:
      'Regular public lectures and educational gatherings featuring renowned scholars for youth, men, and women.',
  },
  {
    id: 'rural-village-outreach',
    title: 'Rural Village Outreach',
    category: 'Community',
    description:
      'Dedicated missions taking Islamic education and community guidance into rural villages.',
  },
  {
    id: 'monthly-daura',
    title: 'Monthly Daura Training',
    category: 'Education',
    description:
      'Specialized monthly preparatory training equipping outreach volunteers before rural deployments.',
  },
  {
    id: 'ramadan-lectures',
    title: 'Annual Ramadan Lecture Series',
    category: 'Dawah',
    description:
      'Intensive knowledge and spiritual enrichment lectures held throughout the blessed month of Ramadan.',
  },
  {
    id: 'youth-family',
    title: 'Youth & Family Empowerment',
    category: 'Youth',
    description:
      'Guidance and educational programs tailored specifically for young people and parents.',
  },
];

export interface ImpactMetric {
  label: string;
  value: string;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  { label: 'Established', value: String(FOUNDATION_INFO.foundedYear) },
  { label: 'Core programs', value: String(FOUNDATION_PROGRAMS.length) },
  { label: 'Daura training', value: 'Monthly' },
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
