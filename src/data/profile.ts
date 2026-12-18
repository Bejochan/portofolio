export interface SkillCluster {
  title: string;
  items: string[];
}

export interface LanguageEntry {
  name: string;
  proficiency: string;
  links?: {
    label: string;
    href?: string;
    lightboxImage?: string;
    lightboxTitle?: string;
    lightboxCaption?: string;
  }[];
}

export const PROFILE_EDUCATION = {
  institution: 'Politeknik Elektronika Negeri Surabaya | PENS',
  degree: 'D4 Applied Data Science',
  period: 'Aug 2024 - Present | Expected 2028',
  gpa: '3.63 / 4.00',
  credits: '76 SKS Verified Sem 1-4 | 21 SKS Active Sem 5',
};

export const PROFILE_HIGHLIGHT_LEADERSHIP = [
  {
    title: 'HIMITOPIA',
    meta: 'Head of Operations Division | May 2026 - Jun 2026',
  },
  {
    title: 'KPU Suksesi HIMIT',
    meta: 'General Election Commission Member | Oct 2025 - Mar 2026',
  },
];

export const PROFILE_HIGHLIGHT_RECORDS = [
  {
    title: 'Satria Data | Big Data Competition',
    meta: 'Official University Delegate | BPTI Kemdiktisaintek | 2026',
  },
  {
    title: 'DATATHON UI',
    meta: 'National Participant | RISTEK Fasilkom UI | 2026',
  },
];

export const TECHNICAL_EXPERTISE: SkillCluster[] = [
  {
    title: 'Machine Learning & Deep Learning',
    items: [
      'PyTorch',
      'OpenAI CLIP',
      'FAISS Vector Search',
      'Amazon Chronos-Bolt',
      'Scikit-Learn',
      'OpenCV',
      'Recommender Systems',
    ],
  },
  {
    title: 'LLM & Generative AI Systems',
    items: [
      'Google Gemini API',
      'Cascading Failover',
      'Dual-Prompt JSON Extraction',
      'SSE Streaming',
    ],
  },
  {
    title: 'Data Engineering & Backend',
    items: [
      'Python',
      'SQL',
      'PostgreSQL',
      'Supabase',
      'Data Pipelines',
      'SQLAlchemy ORM',
      'FastAPI',
      'Flask REST API',
      'APScheduler',
      'Docker Compose',
    ],
  },
  {
    title: 'Analytics, Cloud & DevOps',
    items: [
      'Pandas',
      'NumPy',
      'Git',
      'GitHub Actions CI',
      'Docker Hub',
      'Vercel',
      'Render',
      'Postman',
    ],
  },
];

export const LANGUAGES: LanguageEntry[] = [
  {
    name: 'Bahasa Indonesia',
    proficiency: 'Native',
  },
  {
    name: 'English',
    proficiency: 'Professional Working Proficiency',
    links: [
      {
        label: 'EF SET | C2',
        href: '/profile/certificates/efset/',
      },
      {
        label: 'PEPT | 450',
        lightboxImage: 'https://github.com/user-attachments/assets/d65d33bb-62be-4d62-886e-ab7f62626427',
        lightboxTitle: 'PENS English Proficiency Test | PEPT 450',
        lightboxCaption: 'Listening: 500 | Structure: 430 | Reading: 420 | Cert No: 698/PL14/TA.00.07.05/V/2025',
      },
    ],
  },
  {
    name: 'Japanese',
    proficiency: 'Japan Create Group STEM Talent Program | In Progress',
  },
];
