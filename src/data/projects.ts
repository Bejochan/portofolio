import type { ImageMetadata } from 'astro';

import regokemon1 from '../assets/projects/regokemon-1.webp';
import regokemon2 from '../assets/projects/regokemon-2.webp';
import regokemon3 from '../assets/projects/regokemon-3.webp';
import regokemon4 from '../assets/projects/regokemon-4.webp';
import ispu1 from '../assets/projects/ispu-1.webp';
import ispu2 from '../assets/projects/ispu-2.webp';
import elysia1 from '../assets/projects/elysia-1.webp';
import elysia2 from '../assets/projects/elysia-2.webp';
import elysia3 from '../assets/projects/elysia-3.webp';
import elysia4 from '../assets/projects/elysia-4.webp';
import vibeplay1 from '../assets/projects/vibeplay-1.webp';
import vibeplay2 from '../assets/projects/vibeplay-2.webp';
import vibeplay3 from '../assets/projects/vibeplay-3.webp';
import vibeplay4 from '../assets/projects/vibeplay-4.webp';

export interface ProjectScreenshot {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export interface DiagramStep {
  step: string;
  title: string;
  detail: string;
}

export interface BenchmarkRow {
  parameter: string;
  benchmark: string;
  methodology: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
  icon: 'external' | 'video' | 'github' | 'docker';
}

export interface ProjectEntry {
  slug: string;
  title: string;
  shortTitle: string;
  domain: string;
  subtitle: string;
  period: string;
  role: string;
  teamAttribution?: string[];
  summary: string;
  badges: string[];
  heroProofMetric: string;
  screenshots: ProjectScreenshot[];
  challenge: string;
  architectureFlow: DiagramStep[];
  architectureSteps: string[];
  contributions: string[];
  benchmarks: BenchmarkRow[];
  links: ProjectLink[];
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'regokemon',
    title: 'REGOKEMON',
    shortTitle: 'REGOKEMON',
    domain: 'Multimodal Computer Vision',
    subtitle: 'Triple-Engine AI Visual Identification, Probabilistic Forecasting & Automated Market Valuation',
    period: 'Sep 2026 - Dec 2026',
    role: 'Computer Vision | Model 1, Time-Series Forecasting | Model 3, Data Pipeline & Backend/Docker Engineer',
    teamAttribution: [
      'Adnan Oktar (Bejochan): Model 1 (CLIP ViT-B/32 + FAISS + ORB), Model 3 (Chronos-Bolt Mini), dataset curation & Supabase sync, FastAPI security & GitHub Actions CI, HoloCard3D UI, and multi-service Docker Hub packaging.',
      'Tegar Maulana Kusuma (tegarkusuma12): Model 2 physical defect grading (YOLO26s 800px, mAP@50 = 0.4277 on 1,495 Roboflow v5 images, Two-Tier NMS) and market dashboard aggregations.',
      'Udi Adhahaska Arta Ananta (Kyouji Prinz): offline_service.py CSV fallback and live USD-IDR exchange integration.',
      'Faruq Iqbal Suhail (GumdropAngel): Initial React UI scaffolding.',
    ],
    summary:
      'Triple-Engine AI visual retrieval, probabilistic valuation, and containerized suite. Engineered CLIP ViT-B/32 + FAISS across 20,617 cards (88.2% Top-1 / 100% Top-5, ~18 ms GPU comp.), Chronos-Bolt forecasting (17-59 ms neural), multi-service Docker Hub images, and GitHub Actions CI.',
    badges: ['Python 3.12', 'OpenAI CLIP', 'FAISS | CUDA', 'Chronos-Bolt', 'FastAPI', 'Docker Compose'],
    heroProofMetric: '20,617 Cards | 88.2% Top-1 | ~18 ms GPU Comp.',
    screenshots: [
      {
        src: regokemon1,
        alt: 'REGOKEMON catalog and marketplace view showing TCG cards with USD and IDR pricing filters',
        caption: 'Catalog marketplace indexing 20,617 card variants across 172 sets with currency toggles',
      },
      {
        src: regokemon2,
        alt: 'REGOKEMON market analytic dashboard displaying active priced cards and correlation metrics',
        caption: 'Market analytics summary across 19,686 active-priced cards synchronized via Supabase',
      },
      {
        src: regokemon3,
        alt: 'REGOKEMON live webcam scanner HUD displaying real-time CLIP identification and Top-K matches',
        caption: 'Live Scanner HUD (448x625 px JPEG 0.85, 400 ms polling, 3-frame consensus buffer)',
      },
      {
        src: regokemon4,
        alt: 'REGOKEMON valuation result showing trading signal, condition score, and 7-day Chronos-Bolt forecast',
        caption: 'Amazon Chronos-Bolt 7-day P10/P50/P90 probabilistic quantile forecast and BUY/HOLD/SELL signal',
      },
    ],
    challenge:
      'Secondary trading card marketplaces require instant visual identification across arbitrary camera tilt, variable lighting, and holographic glare, paired with reproducible cloud deployment. Standard classifiers fail across thousands of subtle reprint variants, while naive pixel matching is too slow for real-time workflows. The objective was to architect a security-hardened, containerized retrieval pipeline indexing 20,617 card variations with sub-20 ms GPU component latency, adaptive optical recovery, and probabilistic multi-step time-series price forecasting.',
    architectureFlow: [
      { step: '01 INGEST', title: 'Dual Capture + Live HUD', detail: '2048 px upload (JPEG 0.94) or 448x625 px 400 ms HUD with 3-frame buffer' },
      { step: '02 OPTICS', title: 'Adaptive Preprocess', detail: 'Gamma LUT 0.75/1.6, 5x5 deblur, Canny contour & 4-way orientation' },
      { step: '03 VECTOR', title: 'CLIP ViT-B/32 + FAISS', detail: '512-D L2 IndexFlatIP across 20,617 cards (~18 ms GPU / 83.5 ms CPU)' },
      { step: '04 RERANK', title: 'Top-8 ORB + Sigmoid', detail: 'CLIP + 0.40 ORB calibration (tau=0.03): 88.2% Top-1 / 100% Top-5' },
      { step: '05 FORECAST', title: 'Chronos-Bolt Mini', detail: 'T5 ~21.24M params -> 7-day P10/P50/P90 quantiles in 17-59 ms' },
      { step: '06 DEPLOY', title: 'FastAPI + Docker CI', detail: '14 endpoints, CORS/413/429 CI tests, pre-cached offline compose' },
    ],
    architectureSteps: [
      'Dual-Input Ingestion & Web Live HUD: Static uploads scale up to 2048 px (JPEG 0.94), while the Live Scanner HUD captures 448x625 px (JPEG 0.85) frames every 400 ms with Laplacian sharpness (>= 14), >= 48% confidence gating, and a 3-frame consensus ring buffer (alongside an asynchronous 30+ FPS desktop HUD).',
      'Adaptive Degradation Preprocessing: Neutralizes degraded real-world captures via Gamma LUT (gamma 0.75 low-light, 1.6 overexposure), directional 5x5 deblurring, inner artwork contour rejection, and 4-way smart auto-orientation (0, 90, 180, 270 deg).',
      'Dense Vector Search (CLIP + FAISS): Extracts 512-D L2-normalized vectors via OpenAI CLIP ViT-B/32 and queries FAISS IndexFlatIP (~40.3 MB) across 20,617 cards with ~18 ms GPU component latency (300.8 ms GPU / 469.1 ms Docker CPU end-to-end POST /identify).',
      'Fast ORB Re-Ranking & Calibration: Evaluates Top-8 candidates (Score_CLIP + 0.40 * Score_ORB + tiered rewards) and calibrates confidence via Sigmoid distinct-margin scaling (tau = 0.03), reaching 88.2% Top-1 / 100.0% Top-5 on N=17 validation samples.',
      'Model 3 Probabilistic Forecasting: Amazon Chronos-Bolt Mini (~21.24M params, T5 4-Encoder/4-Decoder, InstanceNorm + Patch 16, output [1, 9, 7]) computes 7-day P10/P50/P90 curves in 17-59 ms pure neural inference (237.6 ms Docker / 658.2 ms GPU API) with Dynamic AI Confidence (55.0%-98.5%) and BUY/HOLD/SELL signals.',
      'Production Containers, CI & Supabase Sync: GitHub Actions Cron syncs 19,686 active-priced cards (95.48%) daily to 4 Supabase PostgreSQL tables while CI security tests and multi-service Docker Hub containers guarantee offline weight reproducibility (HF_HUB_OFFLINE=1).',
    ],
    contributions: [
      'Visual Retrieval & Optical Robustness (Model 1): Indexed 20,617 cards via OpenAI CLIP ViT-B/32, FAISS IndexFlatIP, adaptive preprocessing, 4-way orientation, and Top-8 Fast ORB re-ranking, achieving 88.2% Top-1 / 100.0% Top-5 standard accuracy (100% on Standard & Reprint optical CPU tests; 82.4% / 88.2% live consensus at ~219.7 ms).',
      'Time-Series Foundation Forecasting (Model 3): Integrated Amazon Chronos-Bolt Mini with daily forward-fill resampling and 11 ms local fallback (< 5 historical days, +-10% bands), delivering 17-59 ms post-warmup neural inference.',
      'FastAPI Security Hardening & GitHub Actions CI: Authored 14 REST endpoints (v3.1.0) verified by backend_ci.yml and test_security_hardening.py enforcing CORS whitelists, 15 MB payload limits (HTTP 413), and dual rate limits (60 req/min heavy AI vs 300 req/min identify, HTTP 429).',
      'Multi-Service Docker Compose & Interactive 3D Card: Packaged backend + multi-stage Node 22 / Nginx Alpine frontend with healthchecks, pre-cached weights, Docker Hub releases, and interactive HoloCard3D inspection (63:88 ratio, spring lerp, 360-deg flip).',
    ],
    benchmarks: [
      { parameter: 'Visual Retrieval & Identify API', benchmark: '~18 ms Comp. / 300.8 ms API (GPU)', methodology: 'CLIP ViT-B/32 + FAISS IndexFlatIP (83.5 ms CPU comp. / 469.1 ms Docker CPU)' },
      { parameter: 'Validation Accuracy (N = 17)', benchmark: '88.2% Top-1 / 100.0% Top-5', methodology: 'Standard mode (100% Standard & Reprint optical CPU; 94.1% glare; 88.2% 15-deg tilt)' },
      { parameter: 'Chronos-Bolt Inference Latency', benchmark: '17 - 59 ms Pure Neural', methodology: 'Post-warmup [1, 9, 7] quantile inference (237.6 ms Docker / 658.2 ms GPU API)' },
      { parameter: 'Catalog & Cloud Sync', benchmark: '20,617 Cards (19,686 Priced)', methodology: '172 sets, 95.48% active pricing, 53 broken CDN links purged via daily cron' },
      { parameter: 'Containers & CI Hardening', benchmark: 'Multi-Service + CI Verified', methodology: 'Healthcheck Compose, Node/Nginx multi-stage, CORS / HTTP 413 / HTTP 429 tests' },
    ],
    links: [
      { label: 'Live Web App', href: 'https://regokemon.vercel.app', primary: true, icon: 'external' },
      { label: 'Demo Video', href: 'https://youtu.be/RTqluAPWfuc', icon: 'video' },
      { label: 'Source Code', href: 'https://github.com/Bejochan/pokemon-card-value-analytic-tool', icon: 'github' },
      { label: 'Docker Hub | Backend', href: 'https://hub.docker.com/r/bejochan/regokemon-backend', icon: 'docker' },
      { label: 'Docker Hub | Frontend', href: 'https://hub.docker.com/r/bejochan/regokemon-frontend', icon: 'docker' },
    ],
  },
  {
    slug: 'web-ispu',
    title: 'Web-ISPU | East Java Air Quality Forecasting',
    shortTitle: 'Web-ISPU',
    domain: 'Time-Series Data Engineering & Backend',
    subtitle: 'Automated 24-Hour Air Quality Polling & Resilient Supabase PostgreSQL Synchronization',
    period: 'Apr 2026 - Jun 2026',
    role: 'Backend & Data Pipeline Engineer | Team Project',
    teamAttribution: [
      'Adnan Oktar (Bejochan): Automated backend ETL pipeline, APScheduler hourly OpenWeatherMap polling, Supabase PostgreSQL rolling synchronization, UTC+7 timezone casting fix (Commit 2fb9994), SQLAlchemy connection pool hardening (Commit fb5ef20), Vanilla JS API wiring, and single-service Docker Compose packaging.',
      'Tegar Kusuma (tegarkusuma12): Trained and developed the XGBoost multi-output forecasting models and experiment tracking.',
    ],
    summary:
      'Regional East Java air quality forecasting platform across 38 municipalities. Engineered APScheduler hourly OpenWeatherMap ingestion, UTC+7 PostgreSQL casting, SQLAlchemy pool_pre_ping resilience, and Docker Compose deployment.',
    badges: ['Python 3.10', 'APScheduler', 'Supabase | PostgreSQL', 'SQLAlchemy', 'Docker Compose'],
    heroProofMetric: '38 Municipalities | Hourly Cron | 280s Pool Recycle',
    screenshots: [
      {
        src: ispu1,
        alt: 'Web-ISPU interactive East Java air quality dashboard displaying 38 municipal regions',
        caption: 'Regional East Java monitoring overview across 38 administrative cities and regencies',
      },
      {
        src: ispu2,
        alt: 'Web-ISPU 24-hour rolling pollutant time-series chart across PM2.5, PM10, CO, NO2, SO2, and O3',
        caption: '24-hour rolling forecast output under Permen LHK No. 14/2020 pollutant classifications',
      },
    ],
    challenge:
      'Municipal air quality forecasting across 38 cities and regencies in East Java requires continuous ingestion of 6 pollutant attributes (PM2.5, PM10, CO, NO2, SO2, O3) aligned to Permen LHK No. 14/2020. Earlier runs suffered from serverless PostgreSQL SSL idle dropouts and missing trailing intervals caused by server UTC vs WIB (+07:00) timestamp mismatches. The goal was to build a self-healing automated backend pipeline keeping 24-hour rolling inference datasets fresh without manual intervention.',
    architectureFlow: [
      { step: '01 CRON', title: 'APScheduler Daemon', detail: 'Automated hourly trigger inside Flask runtime without manual runs' },
      { step: '02 POLL', title: 'OpenWeatherMap API', detail: 'Extracts PM2.5, PM10, CO, NO2, SO2, O3 for 38 East Java coordinates' },
      { step: '03 CAST', title: 'UTC+7 Sanitization', detail: 'Explicit PostgreSQL TIMESTAMP WITH TIME ZONE +07:00 casting' },
      { step: '04 STORE', title: 'Supabase Pool', detail: 'SQLAlchemy pool_pre_ping=True & pool_recycle=280 against cold drops' },
      { step: '05 SERVE', title: 'Flask + Docker', detail: 'Single-service Compose (port 5000) serving REST payloads to UI' },
    ],
    architectureSteps: [
      'Automated Hourly Polling: APScheduler triggers periodic extraction every 1 hour from the OpenWeatherMap API across all 38 East Java municipal coordinates.',
      'Pollutant Normalization: Parses JSON responses for 6 core pollutants (PM2.5, PM10, CO, NO2, SO2, O3) into standardized relational records.',
      'Timezone Boundary Enforcement: Applies explicit UTC+7 PostgreSQL casting in mass_seeder.py and scheduler.py so rolling 24-hour windows match local WIB.',
      'Resilient Cloud Pool Management: Configures SQLAlchemy with pre-ping verification and 280-second connection recycling to defeat idle cloud SSL disconnects.',
      'Stateless REST API & Containerization: Serves rolling histories and teammate-trained XGBoost forecasts over Flask endpoints packaged in single-service Docker Compose.',
    ],
    contributions: [
      'Timezone Boundary Bug Resolution (Commit 2fb9994): Eliminated missing trailing window records caused by UTC/WIB discrepancies via CAST(waktu_aktual || \' +07:00\' AS TIMESTAMP WITH TIME ZONE).',
      'Database SSL Dropout Prevention (Commit fb5ef20): Hardened serverless Supabase PostgreSQL connections with SQLAlchemy pool_pre_ping=True and pool_recycle=280 across idle hours.',
      'Single-Service Docker Compose Packaging: Containerized the Flask ingestion backend (port 5000:5000, .env injection, restart policy unless-stopped) and published bejochan/web-prediksi-ispu:latest on Docker Hub.',
    ],
    benchmarks: [
      { parameter: 'Geographic Coverage', benchmark: '38 / 38 Municipalities', methodology: 'Coordinate grid covering all East Java regencies and cities' },
      { parameter: 'Ingestion Schedule', benchmark: 'Hourly Automated Cron', methodology: 'Unattended APScheduler daemon polling OpenWeatherMap API' },
      { parameter: 'Connection Resilience', benchmark: '280s Pool Recycle + Pre-Ping', methodology: 'SQLAlchemy Commit fb5ef20 mitigating idle SSL terminations' },
      { parameter: 'Timestamp Accuracy', benchmark: 'UTC+7 Explicit Casting', methodology: 'PostgreSQL TIMESTAMPTZ normalization across mass_seeder & scheduler' },
    ],
    links: [
      { label: 'Live Demo', href: 'https://web-prediksi-ispu.vercel.app/', primary: true, icon: 'external' },
      { label: 'Source Code', href: 'https://github.com/tegarkusuma12/Web-ISPU', icon: 'github' },
      { label: 'Docker Hub', href: 'https://hub.docker.com/r/bejochan/web-prediksi-ispu', icon: 'docker' },
    ],
  },
  {
    slug: 'elysia',
    title: 'ELYSIA',
    shortTitle: 'ELYSIA',
    domain: 'Conversational LLM & Hybrid Retrieval',
    subtitle: 'Conversational Video Game Recommender & 6-Tier Cascading Gemini Failover Engine',
    period: 'Sep 2026 - Oct 2026',
    role: 'Solo Project',
    summary:
      'Conversational AI video game recommender. Architected 6-tier cascading failover across Google Gemini 3.5 Flash candidate models (Commit 9ed7315), dual-prompt JSON extraction, < 50 ms two-stage pruning, and live SSE streaming on Render.',
    badges: ['Python 3.10', 'Google Gemini', '6-Tier Failover', 'Flask | SSE', 'NumPy'],
    heroProofMetric: '6-Tier Failover | < 50 ms Pruning | SSE Streaming',
    screenshots: [
      {
        src: elysia1,
        alt: 'ELYSIA conversational interface capturing gamer mood and dialogue prompts',
        caption: 'Conversational intake capturing mood, playstyle nuance, and negative constraints',
      },
      {
        src: elysia2,
        alt: 'ELYSIA real-time SSE response stream recommending tailored game candidates',
        caption: 'Word-by-word Server-Sent Events (SSE) stream parsed via ES6 ReadableStream',
      },
      {
        src: elysia3,
        alt: 'ELYSIA dual-prompt deterministic slot extraction and curated result grid',
        caption: 'Two-stage retrieval combining < 50 ms Euclidean pruning with neural LLM re-ranking',
      },
      {
        src: elysia4,
        alt: 'ELYSIA dynamic playstyle coordinate profiling and final recommendation output',
        caption: 'Dynamic playstyle coordinate accumulation and graceful degradation fallback view',
      },
    ],
    challenge:
      'Static game storefront filters cannot parse conversational nuance, momentary player fatigue, or negative constraints such as "fast-paced shooter without melee combat". Meanwhile, production LLM apps fail abruptly when hitting HTTP 429 per-model rate limits. The challenge was building a conversational recommender with deterministic structured preference extraction, sub-50 ms mathematical filtering, and continuous fallback resilience across Google AI model quotas.',
    architectureFlow: [
      { step: '01 STREAM', title: 'SSE Intake', detail: 'Word-by-word token delivery via Flask SSE & ReadableStream' },
      { step: '02 PROMPT', title: 'Dual-Prompt Pass', detail: 'Conversational persona (temp=0.7) + pure JSON slots (temp=0.1)' },
      { step: '03 FAILOVER', title: '6-Tier Gemini Chain', detail: 'gemini-3.5-flash -> 3.6 -> 3.7 -> 3.8 -> 3.5-lite -> flash-latest' },
      { step: '04 PRUNE', title: 'Stage 1 NumPy Filter', detail: '< 50 ms Euclidean DNA + Jaccard + IDR pruning across 24,000+ titles' },
      { step: '05 RERANK', title: 'Stage 2 + Fallback', detail: 'Enforces negative constraints or degrades to session DNA scores' },
    ],
    architectureSteps: [
      'Conversational SSE Stream: Client communicates over Server-Sent Events (SSE) parsed natively by ES6 ReadableStream for responsive word-by-word dialogue.',
      'Dual-Prompt Architecture: Separates dynamic persona generation (temperature = 0.7) from deterministic JSON slot extraction (temperature = 0.1) inside backend inference.',
      '6-Tier Cascading Failover (Commit 9ed7315): Automatically switches across CANDIDATE_MODELS (gemini-3.5-flash -> gemini-3.6-flash -> gemini-3.7-flash -> gemini-3.8-flash -> gemini-3.5-flash-lite -> gemini-flash-latest) on HTTP 429 quota exhaustion.',
      'Heuristic Fallback & Graceful Degradation: If every cloud LLM quota tier is depleted simultaneously, heuristic extraction and accumulated psychographic weights in config.py guide users straight to relevant picks without crashing.',
      'Two-Stage Hybrid Retrieval: Stage 1 prunes 24,000+ game catalog items down to top 25 candidates in < 50 ms via 3D Euclidean DNA distance and Jaccard similarity; Stage 2 runs LLM validation for negative constraints.',
    ],
    contributions: [
      '6-Tier Cascading Failover Engine (Commit 9ed7315): Eliminated HTTP 429 cloud throttling downtime across Google Gemini 3.5 Flash candidate models with zero-crash heuristic degradation.',
      'Dual-Prompt Orchestration & Psychographic Scoring: Engineered deterministic JSON preference extraction (temp = 0.1) alongside adaptive weighting in config.py.',
      'Sub-50 ms Two-Stage Pruning & Render Deployment: Combined vectorized NumPy Euclidean filtering (< 50 ms) with Flask SSE streaming deployed end-to-end on Render (host 0.0.0.0).',
    ],
    benchmarks: [
      { parameter: 'Failover Cascade Depth', benchmark: '6 Sequential Gemini Tiers', methodology: 'gemini-3.5-flash through gemini-flash-latest + heuristic recovery (Commit 9ed7315)' },
      { parameter: 'Stage 1 Vector Pruning', benchmark: '< 50 ms', methodology: 'NumPy 3D Euclidean playstyle distance + Jaccard similarity across 24,000+ games' },
      { parameter: 'Prompt Separation', benchmark: 'temp=0.7 / temp=0.1', methodology: 'Dual-prompt split between natural persona text and deterministic JSON extraction' },
      { parameter: 'Response Transport', benchmark: 'SSE ReadableStream', methodology: 'Zero-dependency Flask event streaming deployed live on Render' },
    ],
    links: [
      { label: 'Live Demo', href: 'https://elysia-video-game-recommendation.onrender.com/', primary: true, icon: 'external' },
      { label: 'Source Code', href: 'https://github.com/Bejochan/conversational-video-game-recommendation-assistant', icon: 'github' },
    ],
  },
  {
    slug: 'vibeplay',
    title: 'VibePlay',
    shortTitle: 'VibePlay',
    domain: 'Recommender System & Data Curation',
    subtitle: 'Interactive Game Recommendation Marketplace & Checkpoint-Persisted Ingestion Pipeline',
    period: 'May 2026 - Jun 2026',
    role: 'Solo Project',
    summary:
      'Interactive game recommendation marketplace powered by Hybrid Content-Based Filtering. Filtered 24,080 RAWG API records into 15,557 curated titles with live Steam IDR pricing, 50-game checkpointing, and a 6-axis playstyle radar chart.',
    badges: ['Python 3.10', 'Scikit-Learn', 'RAWG API', 'Steam Store', '6-Axis Radar'],
    heroProofMetric: '24,080 Raw -> 15,557 Curated | 50-Item Checkpoint',
    screenshots: [
      {
        src: vibeplay1,
        alt: 'VibePlay storefront landing view displaying 12-item playstyle assessment and mood selector',
        caption: 'Interactive 12-item playstyle profiling and dynamic momentary mood selector',
      },
      {
        src: vibeplay2,
        alt: 'VibePlay interactive 6-axis psychographic polygon radar chart comparing player dimensions',
        caption: 'Interactive 6-axis psychographic polygon radar chart shifting coordinates by 15%-35%',
      },
      {
        src: vibeplay3,
        alt: 'VibePlay curated recommendation catalog showing localized Indonesian Rupiah Steam pricing',
        caption: 'Balanced Match vs High-Rating recommendations across 15,557 curated titles with IDR discounts',
      },
      {
        src: vibeplay4,
        alt: 'VibePlay recommendation detail drawer with genre match scoring and Steam metadata',
        caption: 'Multi-attribute similarity breakdown combining Jaccard tags and localized IDR storefront pricing',
      },
    ],
    challenge:
      'Game marketplaces rarely adapt recommendations to momentary player mood or convert global storefronts into localized Indonesian Rupiah (IDR) discounts. Furthermore, enriching tens of thousands of records across external APIs frequently fails mid-run under strict rate throttling. VibePlay needed a fault-tolerant scraping workflow, automated NSFW/price sanitization, and an interactive multidimensional playstyle visualizer.',
    architectureFlow: [
      { step: '01 FETCH', title: 'RAWG + Steam Scrape', detail: '24,080 RAWG records enriched with live Steam Store IDR pricing' },
      { step: '02 SAVE', title: '50-Item Checkpoint', detail: 'try...finally flush to progress_temp.csv preventing rate-limit loss' },
      { step: '03 CLEAN', title: 'Regex Sanitizer', detail: 'filter_prices.py strips NSFW titles -> 15,557 curated titles' },
      { step: '04 PROFILE', title: 'Mood DNA + Radar', detail: '15%-35% mood shift mapped onto interactive 6-axis radar chart' },
    ],
    architectureSteps: [
      'Dataset Enrichment & Checkpointing: fetch_data.py mines 24,080 game records from the RAWG Video Games Database API and enriches them with live Steam Store pricing and active discounts, flushing state to progress_temp.csv every 50 games inside try...finally blocks.',
      'NSFW Sanitization & Currency Normalization: filter_prices.py runs strict regex matching to strip adult or explicit titles and normalize mixed pricing formats into verified Indonesian Rupiah (IDR) integers, producing 15,557 clean curated titles.',
      'Playstyle DNA & Dynamic Mood Shifting: Evaluates 3 polar gameplay dimensions through a 12-item questionnaire and shifts baseline coordinates dynamically by 15%-35% based on momentary mood input.',
      'Hybrid Content-Based Filtering & 6-Axis Radar: Blends Jaccard genre/tag similarity with weighted playstyle vectors and projects compatibility onto an interactive 6-axis psychographic polygon radar chart deployed live on Vercel.',
    ],
    contributions: [
      'Fault-Tolerant 50-Item Checkpointing: Protected large-scale RAWG and Steam ingestion across 24,080 raw game records using persistent try...finally auto-saves to progress_temp.csv every 50 items.',
      'Automated Sanitization & IDR Localization (filter_prices.py): Curated 15,557 clean titles by filtering explicit titles via regex and normalizing live Indonesian Rupiah discounts.',
      'Hybrid Recommender & 6-Axis Radar Visualization: Built Balanced Match and High-Rating Priority modes rendered via an interactive 6-axis psychographic polygon radar chart deployed on Vercel.',
    ],
    benchmarks: [
      { parameter: 'Raw Ingestion -> Curated Corpus', benchmark: '24,080 Raw -> 15,557 Clean', methodology: 'RAWG API + Steam Store IDR enrichment filtered by filter_prices.py' },
      { parameter: 'Scraper Fault Tolerance', benchmark: '50-Game Auto-Checkpoint', methodology: 'try...finally batch persistence to progress_temp.csv' },
      { parameter: 'Mood Vector Adaptation', benchmark: '15% - 35% Dynamic Shift', methodology: 'Momentary mood modulation over 12-item Playstyle DNA baseline' },
      { parameter: 'Visual Profiling Output', benchmark: '6-Axis Polygon Radar', methodology: 'Interactive multidimensional match inspection deployed on Vercel' },
    ],
    links: [
      { label: 'Live Demo', href: 'https://vibeplay-recommendation-system.vercel.app/', primary: true, icon: 'external' },
      { label: 'Source Code', href: 'https://github.com/Bejochan/video-games-recommendation-system', icon: 'github' },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
