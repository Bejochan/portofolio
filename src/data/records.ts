export type RecordCategory = 'competition' | 'certification' | 'organization' | 'language';

export interface CredentialRecord {
  slug: string;
  category: RecordCategory;
  pageTitle: string;
  cardTitle: string;
  subtitle: string;
  issuer: string;
  description: string;
  images: { src: string; alt: string }[];
  backHref: string;
  backLabel: string;
  credentialLabel?: string;
  credentialId?: string;
  verifyUrl?: string;
  originalUrl: string;
  originalLabel: string;
  metadataChecks: string[];
}

export const COMPETITIONS: CredentialRecord[] = [
  {
    slug: 'satria-data',
    category: 'competition',
    pageTitle: 'Satria Data | Big Data Competition',
    cardTitle: 'Satria Data | Big Data Competition',
    subtitle: 'Official University Delegate | BPTI Kemdiktisaintek | 2026',
    issuer: 'Balai Pengembangan Talenta Indonesia | Kemdiktisaintek',
    description:
      'Represented PENS as an official university delegate, engineering an EfficientNet-V2-M and ConvNeXt-Small ensemble with TTA across 26,527 solid waste images to score 97.7511 among 544 university teams.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/de1a82e0-c4ff-482b-826c-5e7cd6aff3ab',
        alt: 'Satria Data 2026 official preliminary leaderboard record for PENS team',
      },
    ],
    backHref: '/profile/competitions/',
    backLabel: 'Back to Competitions & Certs',
    credentialLabel: 'National Leaderboard',
    credentialId: '97.7511 / 544 Teams',
    originalUrl: 'https://github.com/user-attachments/assets/de1a82e0-c4ff-482b-826c-5e7cd6aff3ab',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      'Official University Delegate | PENS',
      'BPTI Kemdiktisaintek Leaderboard',
      '26,527 Images | 3-Class Vision Pipeline',
    ],
  },
  {
    slug: 'datathon-ui',
    category: 'competition',
    pageTitle: 'DATATHON UI 2026',
    cardTitle: 'DATATHON UI',
    subtitle: 'National Participant | RISTEK Fasilkom UI | 2026',
    issuer: 'RISTEK Fasilkom UI & OpenAI',
    description:
      'Built a LightGBM spatial-temporal traffic speed forecasting pipeline across 20, 40, and 60-minute horizons with a bilingual NLP road parser, plus Stanford Wikispeedia next-click graph prediction modeling.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/28504c61-ece9-4a9a-97f8-c976f5c6eb67',
        alt: 'DATATHON 2026 University Track certificate issued by RISTEK Fasilkom UI',
      },
    ],
    backHref: '/profile/competitions/',
    backLabel: 'Back to Competitions & Certs',
    credentialLabel: 'Certificate ID',
    credentialId: 'R2026-2580-5929',
    verifyUrl: 'https://verify.ristek.cs.ui.ac.id',
    originalUrl: 'https://github.com/user-attachments/assets/28504c61-ece9-4a9a-97f8-c976f5c6eb67',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      'University Track | RISTEK UI',
      'ID: R2026-2580-5929',
      'Online Portal Verifiable',
    ],
  },
  {
    slug: 'ara-its',
    category: 'competition',
    pageTitle: 'Data Science Competition ARA ITS 7.0',
    cardTitle: 'Data Science Competition ARA ITS 7.0',
    subtitle: 'National Participant | Institut Teknologi Sepuluh Nopember | 2026',
    issuer: 'Department of Information Technology & HMIT ITS',
    description:
      'Competed nationally in road infrastructure computer vision analytics, developing an object detection and bounding-box localization pipeline identifying asphalt potholes and pavement defects across real-world dashcam frames.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/88b010a5-21d2-4d3f-b3cd-4c826f7e6f34',
        alt: 'ARA ITS 7.0 Data Science Competition certificate',
      },
    ],
    backHref: '/profile/competitions/',
    backLabel: 'Back to Competitions & Certs',
    credentialLabel: 'Certificate No',
    credentialId: '921/SER/ARA/RISTEK/HMIT-ITS/II/2026',
    originalUrl: 'https://github.com/user-attachments/assets/88b010a5-21d2-4d3f-b3cd-4c826f7e6f34',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      'National Competition Certificate',
      'Issued Feb 2026 | HMIT ITS',
      'Computer Vision Road Analytics',
    ],
  },
  {
    slug: 'gammafest',
    category: 'competition',
    pageTitle: 'Gammafest Data Science Competition 2026',
    cardTitle: 'Gammafest Data Science Competition',
    subtitle: 'National Participant | IPB University | 2026',
    issuer: 'Gamma Sigma Beta | IPB University',
    description:
      'Engineered predictive tabular models on a 78,772-row multidimensional football analytics dataset spanning 47 features including ELO ratings, recent form, venue elevation, climate variables, and macroeconomic indicators.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/3f9cea35-c8d8-4b7e-8468-f2435c356fd3',
        alt: 'Gammafest 2026 Data Science Competition certificate issued by IPB University',
      },
    ],
    backHref: '/profile/competitions/',
    backLabel: 'Back to Competitions & Certs',
    credentialLabel: 'Certificate No',
    credentialId: '0294/SRTF/C.2/GSB/VI/2026',
    originalUrl: 'https://github.com/user-attachments/assets/3f9cea35-c8d8-4b7e-8468-f2435c356fd3',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      'National Competition Certificate',
      'Issued Jun 2026 | IPB University',
      '78,772 Rows | 47 Features',
    ],
  },
  {
    slug: 'gelar-rasa-2025',
    category: 'competition',
    pageTitle: 'Gelar Rasa Data Science Competition 2025',
    cardTitle: 'Gelar Rasa Data Science | 2025',
    subtitle: 'National Participant | UPN Veteran Jawa Timur | 2025',
    issuer: 'HIMASADA Fakultas Ilmu Komputer UPN Veteran Jawa Timur',
    description:
      'Executed e-commerce marketplace analytics combining exploratory demand forecasting with NLP customer review sentiment mining and keyword extraction to surface purchasing drivers across noisy product review corpora.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/bdc6436d-8bab-4dc9-9630-30c53a5b6dd6',
        alt: 'Gelar Rasa Data Science Competition 2025 certificate',
      },
    ],
    backHref: '/profile/competitions/',
    backLabel: 'Back to Competitions & Certs',
    credentialLabel: 'Certificate No',
    credentialId: '655/UN63.7/TU/2025',
    originalUrl: 'https://github.com/user-attachments/assets/bdc6436d-8bab-4dc9-9630-30c53a5b6dd6',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      'National Competition Certificate',
      'Issued Nov 2025 | UPN Jatim',
      'Demand Forecasting & Review NLP',
    ],
  },
  {
    slug: 'gelar-rasa-2024',
    category: 'competition',
    pageTitle: 'Gelar Rasa Data Science Competition 2024',
    cardTitle: 'Gelar Rasa Data Science | 2024',
    subtitle: 'National Participant | UPN Veteran Jawa Timur | 2024',
    issuer: 'HIMASADA Fakultas Ilmu Komputer UPN Veteran Jawa Timur',
    description:
      'Completed first-semester national data science competition, executing structured exploratory data analysis, missing-value cleaning, feature engineering, and baseline predictive modeling across Industry 5.0 operational efficiency datasets.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/a5c5ea93-1860-4d91-8470-86335d4ed895',
        alt: 'Gelar Rasa Data Science Competition 2024 certificate',
      },
    ],
    backHref: '/profile/competitions/',
    backLabel: 'Back to Competitions & Certs',
    credentialLabel: 'Certificate No',
    credentialId: '1846/UN63.7/2024',
    originalUrl: 'https://github.com/user-attachments/assets/a5c5ea93-1860-4d91-8470-86335d4ed895',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      'National Competition Certificate',
      'Issued Nov 2024 | UPN Jatim',
      'EDA & Predictive Modeling',
    ],
  },
];

export const CERTIFICATIONS: CredentialRecord[] = [
  {
    slug: 'data-science',
    category: 'certification',
    pageTitle: 'Dicoding | Belajar Dasar Data Science',
    cardTitle: 'Dicoding | Belajar Dasar Data Science',
    subtitle: 'Dicoding Indonesia | Dec 2024 - Dec 2027',
    issuer: 'Dicoding Indonesia',
    description:
      'Applied data science methodology covering structured exploration, statistical foundations, data cleansing, and end-to-end analytical pipeline workflows.',
    images: [
      { src: 'https://github.com/user-attachments/assets/afc2a40d-7aa0-444e-ab4c-cfb4a1e8257e', alt: 'Belajar Dasar Data Science certificate page 1' },
      { src: 'https://github.com/user-attachments/assets/96fa2704-c6eb-4547-8f2e-4f69f4150abc', alt: 'Belajar Dasar Data Science transcript page 2' },
      { src: 'https://github.com/user-attachments/assets/9af262cc-81eb-4a90-8ff0-7e6c0de0ce1a', alt: 'Belajar Dasar Data Science syllabus page 3' },
      { src: 'https://github.com/user-attachments/assets/4f9cbec1-0662-499b-bce4-a2e36537077c', alt: 'Belajar Dasar Data Science syllabus page 4' },
    ],
    backHref: '/profile/competitions/',
    backLabel: 'Back to Competitions & Certs',
    credentialLabel: 'Credential ID',
    credentialId: '4EXG7LKG1PRL',
    verifyUrl: 'https://www.dicoding.com/certificates/4EXG7LKG1PRL',
    originalUrl: 'https://github.com/user-attachments/files/33161875/Belajar.Dasar.Data.Science.Dicoding.pdf',
    originalLabel: 'Open Official PDF',
    metadataChecks: [
      '4-Page Official PDF',
      'ID: 4EXG7LKG1PRL',
      'Valid Dec 2024 - Dec 2027',
    ],
  },
  {
    slug: 'python',
    category: 'certification',
    pageTitle: 'Dicoding | Memulai Pemrograman dengan Python',
    cardTitle: 'Dicoding | Memulai Pemrograman dengan Python',
    subtitle: 'Dicoding Indonesia | Jan 2025 - Jan 2028',
    issuer: 'Dicoding Indonesia',
    description:
      'Production Python engineering spanning data structures, modular functions, object-oriented design, error handling, and unit testing standards.',
    images: [
      { src: 'https://github.com/user-attachments/assets/b264685d-d697-4880-a65d-ea82c334d082', alt: 'Memulai Pemrograman dengan Python certificate page 1' },
      { src: 'https://github.com/user-attachments/assets/c81a9eb6-0d96-43ca-8783-eb0056bac56e', alt: 'Memulai Pemrograman dengan Python transcript page 2' },
      { src: 'https://github.com/user-attachments/assets/9efeede6-dcd3-4897-ba0c-2f511a473829', alt: 'Memulai Pemrograman dengan Python syllabus page 3' },
    ],
    backHref: '/profile/competitions/',
    backLabel: 'Back to Competitions & Certs',
    credentialLabel: 'Credential ID',
    credentialId: 'KEXL7351YXG2',
    verifyUrl: 'https://www.dicoding.com/certificates/KEXL7351YXG2',
    originalUrl: 'https://github.com/user-attachments/files/33161909/Memulai.Pemrograman.dengan.Python.Dicoding.pdf',
    originalLabel: 'Open Official PDF',
    metadataChecks: [
      '3-Page Official PDF',
      'ID: KEXL7351YXG2',
      'Valid Jan 2025 - Jan 2028',
    ],
  },
  {
    slug: 'sql',
    category: 'certification',
    pageTitle: 'Dicoding | Belajar Dasar Structured Query Language',
    cardTitle: 'Dicoding | Belajar Dasar SQL',
    subtitle: 'Dicoding Indonesia | Dec 2024 - Dec 2027',
    issuer: 'Dicoding Indonesia',
    description:
      'Relational database engineering covering schema design, multi-table joins, nested subqueries, aggregate transformations, and structured query optimization.',
    images: [
      { src: 'https://github.com/user-attachments/assets/78732e28-fdc5-4455-9240-616c0343c5d6', alt: 'Belajar Dasar SQL certificate page 1' },
      { src: 'https://github.com/user-attachments/assets/e69ae694-71bf-4651-87f7-ef85dd70baa7', alt: 'Belajar Dasar SQL transcript page 2' },
      { src: 'https://github.com/user-attachments/assets/543ba91e-37ca-4e42-97d0-f7c55e139871', alt: 'Belajar Dasar SQL syllabus page 3' },
    ],
    backHref: '/profile/competitions/',
    backLabel: 'Back to Competitions & Certs',
    credentialLabel: 'Credential ID',
    credentialId: '1RXY286R1XVM',
    verifyUrl: 'https://www.dicoding.com/certificates/1RXY286R1XVM',
    originalUrl: 'https://github.com/user-attachments/files/33161988/Belajar.Dasar.SQL.Dicoding.pdf',
    originalLabel: 'Open Official PDF',
    metadataChecks: [
      '3-Page Official PDF',
      'ID: 1RXY286R1XVM',
      'Valid Dec 2024 - Dec 2027',
    ],
  },
  {
    slug: 'sic',
    category: 'certification',
    pageTitle: 'Samsung Innovation Campus | Batch 7',
    cardTitle: 'Samsung Innovation Campus | Batch 7',
    subtitle: 'Samsung Electronics | Stage 1 Python Programming',
    issuer: 'Samsung Electronics Indonesia',
    description:
      'Stage 1 Code Kickstart training covering Python algorithm design, control structures, problem decomposition, and computational logic assessments.',
    images: [
      { src: 'https://github.com/user-attachments/assets/9b0d16fd-2749-4801-a14d-95d188b95482', alt: 'Samsung Innovation Campus Batch 7 certificate page 1' },
      { src: 'https://github.com/user-attachments/assets/c566f812-8e36-41a1-8534-f20d548d0904', alt: 'Samsung Innovation Campus Batch 7 curriculum page 2' },
    ],
    backHref: '/profile/competitions/',
    backLabel: 'Back to Competitions & Certs',
    credentialLabel: 'Certificate No',
    credentialId: '2850/SEIN-CC-SIC7/CP/Mahasiswa/2025-2026',
    originalUrl: 'https://github.com/user-attachments/files/33162010/Partisipasi.Samsung.Innovation.Campus.SIC.pdf',
    originalLabel: 'Open Official PDF',
    metadataChecks: [
      '2-Page Official PDF',
      'Issued Oct 2025 | Samsung',
      'Stage 1: Python Programming',
    ],
  },
];

export const ORGANIZATIONS: CredentialRecord[] = [
  {
    slug: 'himitopia',
    category: 'organization',
    pageTitle: 'HIMITOPIA | Head of Operations Division',
    cardTitle: 'HIMITOPIA',
    subtitle: 'Head of Operations Division | HIMIT PENS | May 2026 - Jun 2026',
    issuer: 'Himpunan Mahasiswa Teknik Informatika PENS',
    description:
      'Led a 10-member operational and logistics division for HIMITOPIA, coordinating stage infrastructure, audio systems, lighting rigs, and physical equipment at Lapangan Merah PENS for 150+ attendees with zero electrical downtime.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/b3264929-8a4c-4f24-94d1-05ba4024cfce',
        alt: 'HIMITOPIA 2026 Head of Operations Division official committee certificate',
      },
    ],
    backHref: '/profile/organization/',
    backLabel: 'Back to Organizations',
    credentialLabel: 'SK Kepanitiaan',
    credentialId: '26.1.18/A/Se/HMT/HIMIT-PENS/VI/2026',
    originalUrl: 'https://github.com/user-attachments/assets/b3264929-8a4c-4f24-94d1-05ba4024cfce',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      'Head of Operations | 10-Member Team',
      '150+ Attendees | Zero Downtime',
      'SK: 26.1.18/A/Se/HMT/HIMIT-PENS/VI/2026',
    ],
  },
  {
    slug: 'kpu-suksesi',
    category: 'organization',
    pageTitle: 'KPU Suksesi HIMIT | General Election Commission',
    cardTitle: 'KPU Suksesi HIMIT',
    subtitle: 'General Election Commission Member | HIMIT PENS | Oct 2025 - Mar 2026',
    issuer: 'Student Representative Council | BPA HIMIT PENS',
    description:
      'Appointed by the Student Representative Council | BPA HIMIT to an independent 9-member election commission, co-formulating electoral governance, ethical codes, and violation rules while overseeing leadership succession for 600+ student constituents without disputes.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/dc53597f-f18e-48f2-9b95-0358ef029376',
        alt: 'KPU Suksesi HIMIT 2025 General Election Commission official decree',
      },
    ],
    backHref: '/profile/organization/',
    backLabel: 'Back to Organizations',
    credentialLabel: 'SK Pembentukan BPA',
    credentialId: '2.2/EX/SK/BPA-HIMIT/XI/2025',
    originalUrl: 'https://github.com/user-attachments/assets/dc53597f-f18e-48f2-9b95-0358ef029376',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      'Independent 9-Member Commission',
      '600+ Constituents | Zero Disputes',
      'SK: 2.2/EX/SK/BPA-HIMIT/XI/2025',
    ],
  },
  {
    slug: 'dse-pens',
    category: 'organization',
    pageTitle: 'Data Science Expo PENS',
    cardTitle: 'Data Science Expo PENS',
    subtitle: 'Event Committee & Lab Tour Guide | PENS | Mar 2026 - Apr 2026',
    issuer: 'Politeknik Elektronika Negeri Surabaya | PENS',
    description:
      'Served on the departmental outreach committee as one of eight lab tour guides, leading campus routes and introducing the Data Engineering and Data Analytics laboratories to ~90 prospective grade 12 high school students.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/d3fe44cc-85da-4078-81f3-61a1eae44fa4',
        alt: 'Data Science Expo PENS 2026 committee certificate',
      },
    ],
    backHref: '/profile/organization/',
    backLabel: 'Back to Organizations',
    credentialLabel: 'SK Panitia',
    credentialId: '1513/DST/PL14/JM.02.00.03/IV/2026',
    originalUrl: 'https://github.com/user-attachments/assets/d3fe44cc-85da-4078-81f3-61a1eae44fa4',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      'Data Engineering & Analytics Labs',
      '~90 High School Visitors',
      'SK: 1513/DST/PL14/JM.02.00.03/IV/2026',
    ],
  },
  {
    slug: 'dynamic-itds',
    category: 'organization',
    pageTitle: 'Dynamic Pengenalan Jurusan HIMIT',
    cardTitle: 'Dynamic Pengenalan Jurusan HIMIT',
    subtitle: 'Operations Division Member | HIMIT PENS | Apr 2026 - May 2026',
    issuer: 'Himpunan Mahasiswa Teknik Informatika PENS',
    description:
      'Directed field operations, cross-building route coordination, rundown timing, and simulation equipment readiness within the departmental onboarding division to guide ~240 incoming Informatics and Data Science freshmen smoothly across PENS.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/480c40f4-cfad-4151-9a56-4dcd55a2d829',
        alt: 'Dynamic Pengenalan Jurusan HIMIT 2026 committee certificate',
      },
    ],
    backHref: '/profile/organization/',
    backLabel: 'Back to Organizations',
    credentialLabel: 'SK Panitia',
    credentialId: '29.1.17/A/Se/PSDM/HIMIT-PENS/VI/2026',
    originalUrl: 'https://github.com/user-attachments/assets/480c40f4-cfad-4151-9a56-4dcd55a2d829',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      'Departmental Orientation Operations',
      '~240 Incoming Engineering Freshmen',
      'SK: 29.1.17/A/Se/PSDM/HIMIT-PENS/VI/2026',
    ],
  },
  {
    slug: 'it-comp',
    category: 'organization',
    pageTitle: 'IT COMP SENOR',
    cardTitle: 'IT COMP SENOR',
    subtitle: 'Tournament Logistics & Equipment Committee | HIMIT PENS | May 2026 - Jun 2026',
    issuer: 'Himpunan Mahasiswa Teknik Informatika PENS',
    description:
      'Coordinated tournament logistics and competition hardware across 31 class cohorts, troubleshooting multi-brand FIFA console gamepads, managing rapid match turnarounds, and officiating badminton fixtures as an accredited court line judge.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/85267b09-9629-41df-9f19-f9fea3d6d3a9',
        alt: 'IT COMP SENOR 2026 committee certificate',
      },
    ],
    backHref: '/profile/organization/',
    backLabel: 'Back to Organizations',
    credentialLabel: 'SK Panitia',
    credentialId: '28.1.20/A/Se/SENOR/HIMIT-PENS/VI/2026',
    originalUrl: 'https://github.com/user-attachments/assets/85267b09-9629-41df-9f19-f9fea3d6d3a9',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      '31 Class Cohorts | Multi-Sport',
      'Esports Setup & Badminton Official',
      'SK: 28.1.20/A/Se/SENOR/HIMIT-PENS/VI/2026',
    ],
  },
  {
    slug: 'workplace',
    category: 'organization',
    pageTitle: 'Workplace Exploration x Workcraft',
    cardTitle: 'Workplace Exploration x Workcraft',
    subtitle: 'Technical Audiovisual & Operations | HIMIT PENS | Apr 2025 - May 2025',
    issuer: 'Himpunan Mahasiswa Teknik Informatika PENS',
    description:
      'Operated live slide projection and hybrid Zoom broadcast infrastructure during a department-wide career seminar, connecting ~100 student attendees with industry HR practitioners and alumni on ATS resume standards and portfolio craftsmanship.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/d1730da7-198a-465d-b52d-7c37f672fddd',
        alt: 'Workplace Exploration x Workcraft 2025 committee certificate',
      },
    ],
    backHref: '/profile/organization/',
    backLabel: 'Back to Organizations',
    credentialLabel: 'SK Panitia',
    credentialId: '62.4.12/A/Se/LUGRI-PSDM/HIMIT-PENS/V/2025',
    originalUrl: 'https://github.com/user-attachments/assets/d1730da7-198a-465d-b52d-7c37f672fddd',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      'Hybrid Audiovisual Operations',
      '~100 Student Attendees',
      'SK: 62.4.12/A/Se/LUGRI-PSDM/HIMIT-PENS/V/2025',
    ],
  },
  {
    slug: 'mentoring',
    category: 'organization',
    pageTitle: 'Mentoring Mahasiswa Baru | UKKI PENS',
    cardTitle: 'Mentoring Mahasiswa Baru',
    subtitle: 'Peer & Academic Student Mentor | UKKI PENS | Sep 2025 - Dec 2025',
    issuer: 'Unit Kegiatan Kerohanian Islam PENS',
    description:
      'Mentored a small cohort of 6 incoming first-year students across their initial semester, delivering structured guidance on technical coursework adaptation, weekly time management, respectful campus communication, and personal academic integrity.',
    images: [
      {
        src: 'https://github.com/user-attachments/assets/ebf798a0-686e-478f-aea1-bd1757f5b773',
        alt: 'Mentoring Mahasiswa Baru UKKI PENS 2025 mentor certificate',
      },
    ],
    backHref: '/profile/organization/',
    backLabel: 'Back to Organizations',
    credentialLabel: 'SK UKKI PENS',
    credentialId: '11.73/APC89/UKKI-PENS/V/2026',
    originalUrl: 'https://github.com/user-attachments/assets/ebf798a0-686e-478f-aea1-bd1757f5b773',
    originalLabel: 'Open Original Image',
    metadataChecks: [
      '6 Freshmen Mentee Cohort',
      'Sep 2025 - Dec 2025',
      'SK: 11.73/APC89/UKKI-PENS/V/2026',
    ],
  },
];

export const LANGUAGE_CREDENTIALS: CredentialRecord[] = [
  {
    slug: 'efset',
    category: 'language',
    pageTitle: 'EF SET English Certificate | 71/100 C2 Proficient',
    cardTitle: 'EF SET English Certificate | 71/100',
    subtitle: 'EF Standard English Test | CEFR C2 Proficient | Oct 2026',
    issuer: 'EF Standard English Test | EF SET',
    description:
      'Official CEFR C2 Proficient score of 71/100 issued October 2026 (Listening: 74/100 C2 Proficient, Reading: 67/100 C1 Advanced).',
    images: [
      {
        src: 'https://cdn.efset.org/efset-widget/img/v2/social-media/2part/71.jpg',
        alt: 'EF SET English Certificate 71/100 C2 Proficient score card',
      },
    ],
    backHref: '/profile/',
    backLabel: 'Back to Profile',
    credentialLabel: 'Credential ID',
    credentialId: 'FkSvXU',
    verifyUrl: 'https://cert.efset.org/FkSvXU',
    originalUrl: 'https://certificates-eu-west-1.efset.org/v2/certificates/FkSvXU/pdf?locale=en',
    originalLabel: 'Open Official PDF',
    metadataChecks: [
      'Overall: 71/100 | CEFR C2',
      'Listening: 74 | Reading: 67',
      'ID: FkSvXU | Non-Expiring',
    ],
  },
];

export const ALL_RECORDS: CredentialRecord[] = [
  ...COMPETITIONS,
  ...CERTIFICATIONS,
  ...ORGANIZATIONS,
  ...LANGUAGE_CREDENTIALS,
];

export function getRecordBySlug(slug: string): CredentialRecord | undefined {
  return ALL_RECORDS.find((record) => record.slug === slug);
}
