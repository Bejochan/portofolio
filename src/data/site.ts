export interface NavItem {
  label: string;
  href: string;
  matchPrefix: string;
}

export interface CommandItem {
  label: string;
  hint: string;
  href?: string;
  action?: 'copy-email' | 'toggle-theme';
  keywords: string;
}

export const SITE = {
  name: 'Adnan Oktar',
  roleTitle: 'Applied AI & Data Systems Engineer',
  url: 'https://adnanoktar.vercel.app',
  email: 'adnanoktar.ds@gmail.com',
  phone: '+62 822 3010 8129',
  location: 'Surabaya, East Java, Indonesia',
  linkedin: 'https://www.linkedin.com/in/adnanoktar-ds/',
  github: 'https://github.com/Bejochan',
  heroSummary:
    'Applied Data Science undergraduate at PENS. Architect of 4 deployed production systems across ~18 ms CLIP+FAISS visual retrieval, 6-tier cascading Gemini failover, Chronos-Bolt forecasting, and hourly weather/pollutant SQL ingestion in Python and PostgreSQL.',
  profileBio:
    'Applied Data Science undergraduate at Politeknik Elektronika Negeri Surabaya | PENS with 4 deployed end-to-end systems. Specializing in ~18 ms CLIP+FAISS visual retrieval, 6-tier cascading Gemini failover, Chronos-Bolt quantile forecasting, and automated hourly SQL data pipelines in Python and PostgreSQL. Available for full-time Semester 6 Internship | Late Dec 2026 to Early Jun 2027.',
  availability:
    'Semester 6 Internship Availability: Late Dec 2026 - Early Jun 2027 | Surabaya / Sidoarjo WFO-Hybrid or Full Remote',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', matchPrefix: '/' },
  { label: 'Profile', href: '/profile/', matchPrefix: '/profile' },
  { label: 'Projects', href: '/project/', matchPrefix: '/project' },
  { label: 'Persona', href: '/persona/', matchPrefix: '/persona' },
];

export const COMMAND_ITEMS: CommandItem[] = [
  { label: 'Home | Overview & Flagship Systems', hint: '/', href: '/', keywords: 'home start landing flagship' },
  { label: 'Profile | Dossier, Skills & Credentials', hint: '/profile/', href: '/profile/', keywords: 'profile education skills languages bio' },
  { label: 'Projects | All 4 Deployed Case Studies', hint: '/project/', href: '/project/', keywords: 'projects engineering portfolio work' },
  { label: 'REGOKEMON | Visual Retrieval & Chronos-Bolt', hint: '/project/regokemon/', href: '/project/regokemon/', keywords: 'regokemon pokemon clip faiss chronos fastapi docker' },
  { label: 'Web-ISPU | East Java Air Quality Pipeline', hint: '/project/web-ispu/', href: '/project/web-ispu/', keywords: 'ispu air quality apscheduler supabase postgresql docker' },
  { label: 'ELYSIA | Conversational Gemini Failover AI', hint: '/project/elysia/', href: '/project/elysia/', keywords: 'elysia llm gemini failover sse render recommender' },
  { label: 'VibePlay | Hybrid Game Recommender', hint: '/project/vibeplay/', href: '/project/vibeplay/', keywords: 'vibeplay steam rawg radar recommender python' },
  { label: 'Curriculum Vitae | Interactive Preview & PDF', hint: '/cv/', href: '/cv/', keywords: 'cv resume pdf download ats' },
  { label: 'Competitions & Professional Certifications', hint: '/profile/competitions/', href: '/profile/competitions/', keywords: 'competitions satria data datathon ara gammafest dicoding samsung' },
  { label: 'Organization & Leadership Records', hint: '/profile/organization/', href: '/profile/organization/', keywords: 'organization himitopia kpu dynamic expo mentoring senor workplace' },
  { label: 'EF SET | C2 English Certificate', hint: '/profile/certificates/efset/', href: '/profile/certificates/efset/', keywords: 'efset english c2 proficiency certificate' },
  { label: 'Persona | Off-Duty Logs & Telemetry', hint: '/persona/', href: '/persona/', keywords: 'persona mbti enneagram spotify letterboxd backloggd radar' },
  { label: 'Copy Official Email | adnanoktar.ds@gmail.com', hint: 'ACTION', action: 'copy-email', keywords: 'email contact copy mail' },
  { label: 'Toggle Light / Dark Theme', hint: 'THEME', action: 'toggle-theme', keywords: 'theme dark light color mode' },
];
