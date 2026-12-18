import type { ImageMetadata } from 'astro';

import sorePoster from '../assets/leisure/sore.webp';
import silentVoicePoster from '../assets/leisure/silent_voice.webp';
import basterdsPoster from '../assets/leisure/basterds.webp';
import suicideSquadPoster from '../assets/leisure/suicide_squad.webp';
import dissidiaPoster from '../assets/leisure/dissidia.webp';
import bg3Poster from '../assets/leisure/bg3.webp';
import eldenRingPoster from '../assets/leisure/elden_ring.webp';
import persona5Poster from '../assets/leisure/persona5.webp';

export interface CultureTrait {
  label: string;
  value: string;
  descriptor: string;
  source?: string;
}

export interface AudioLog {
  title: string;
  href: string;
  note: string;
}

export interface RadarAxis {
  id: string;
  label: string;
  score: number;
  cx: number;
  cy: number;
  tx: number;
  ty: number;
  anchor: 'start' | 'middle' | 'end';
  detail: string;
}

export interface LeisureItem {
  title: string;
  year: string;
  genre: string;
  rating: string;
  creator: string;
  href: string;
  poster: ImageMetadata;
}

export const CULTURE_FIT: CultureTrait[] = [
  {
    label: 'MBTI Type',
    value: 'INFJ-T',
    descriptor: 'Advocate | Visionary',
    source: '16Personalities',
  },
  {
    label: 'Enneagram',
    value: 'Type 5',
    descriptor: 'The Investigator',
  },
  {
    label: 'Enneagram Wings',
    value: '5w4 & 5w6',
    descriptor: 'Iconoclast / Problem Solver',
  },
  {
    label: 'Hogwarts House',
    value: 'Slytherin',
    descriptor: 'Pride, Ambition, Cunning',
    source: 'Wizarding World Sorting',
  },
];

export const AUDIO_LOGS: AudioLog[] = [
  {
    title: 'Blueberry Cheesecake',
    href: 'https://open.spotify.com/playlist/6mZDThXiUq5Eo7tAWcUEvW?si=ccb94fec96d74134',
    note: 'Sweet euphoria melting into a bittersweet tang, a velvet collision of fleeting highs and quiet goodbyes.',
  },
  {
    title: 'Cassis Affogato',
    href: 'https://open.spotify.com/playlist/5dxWhbv5Egq39CqkONp5rh?si=ad27c97214d44b50',
    note: 'Where bitter meets smooth, capturing the electric sensation of stepping into a cinematic edit.',
  },
  {
    title: 'Apple Strudel',
    href: 'https://open.spotify.com/playlist/7meEffakruv51EDBHAuNuX?si=89cb875be1894065',
    note: 'Crisp layers meeting vibrant rhythms, a bouncy fusion fueled by endless late-night energy.',
  },
];

export const RADAR_AXES: RadarAxis[] = [
  {
    id: 'introversion',
    label: 'INTROVERSION',
    score: 78,
    cx: 150,
    cy: 64.2,
    tx: 150,
    ty: 16,
    anchor: 'middle',
    detail: 'Synthesized from MBTI Introvert 63% and Enneagram 5 deep solitary focus.',
  },
  {
    id: 'spontaneity',
    label: 'SPONTANEITY',
    score: 39,
    cx: 187.2,
    cy: 128.5,
    tx: 256,
    ty: 96,
    anchor: 'start',
    detail: 'MBTI Prospecting 39%: favors structured engineering schedules over sudden interruptions.',
  },
  {
    id: 'ambition',
    label: 'AMBITION',
    score: 83,
    cx: 229.1,
    cy: 195.6,
    tx: 256,
    ty: 214,
    anchor: 'start',
    detail: 'Slytherin core drive: high ownership to optimize bottlenecks and ship production targets.',
  },
  {
    id: 'vigilance',
    label: 'VIGILANCE',
    score: 68,
    cx: 150,
    cy: 224.8,
    tx: 150,
    ty: 292,
    anchor: 'middle',
    detail: 'MBTI Turbulent 58% + Wing 5w6: continuous edge-case and failover anticipation.',
  },
  {
    id: 'sociability',
    label: 'SOCIABILITY',
    score: 37,
    cx: 114.8,
    cy: 170.4,
    tx: 44,
    ty: 214,
    anchor: 'end',
    detail: 'MBTI Extravert 37%: deep one-on-one syncs work better than unstructured group chatter.',
  },
  {
    id: 'imagination',
    label: 'IMAGINATION',
    score: 72,
    cx: 81.4,
    cy: 110.4,
    tx: 44,
    ty: 96,
    anchor: 'end',
    detail: 'MBTI Intuitive 58% + Wing 5w4: high capacity for abstract system architecture.',
  },
];

export const LETTERBOXD_TOP4: LeisureItem[] = [
  {
    title: 'SORE: Istri dari Masa Depan',
    year: '2025',
    genre: 'Romance',
    rating: '3.9/5',
    creator: 'Yandy Laurens',
    href: 'https://letterboxd.com/film/sore-a-wife-from-the-future/',
    poster: sorePoster,
  },
  {
    title: 'A Silent Voice',
    year: '2016',
    genre: 'Drama',
    rating: '4.2/5',
    creator: 'Naoko Yamada',
    href: 'https://letterboxd.com/film/a-silent-voice-the-movie/',
    poster: silentVoicePoster,
  },
  {
    title: 'Inglourious Basterds',
    year: '2009',
    genre: 'War',
    rating: '4.4/5',
    creator: 'Quentin Tarantino',
    href: 'https://letterboxd.com/film/inglourious-basterds/',
    poster: basterdsPoster,
  },
  {
    title: 'The Suicide Squad',
    year: '2021',
    genre: 'Action',
    rating: '3.5/5',
    creator: 'James Gunn',
    href: 'https://letterboxd.com/film/the-suicide-squad/',
    poster: suicideSquadPoster,
  },
];

export const BACKLOGGD_TOP4: LeisureItem[] = [
  {
    title: 'Dissidia Final Fantasy',
    year: '2008',
    genre: 'Fighter',
    rating: '3.8/5',
    creator: 'Square Enix',
    href: 'https://backloggd.com/games/dissidia-final-fantasy/',
    poster: dissidiaPoster,
  },
  {
    title: "Baldur's Gate 3",
    year: '2023',
    genre: 'CRPG',
    rating: '4.6/5',
    creator: 'Larian Studios',
    href: 'https://backloggd.com/games/baldurs-gate-iii/',
    poster: bg3Poster,
  },
  {
    title: 'Elden Ring',
    year: '2022',
    genre: 'RPG',
    rating: '4.6/5',
    creator: 'FromSoftware',
    href: 'https://backloggd.com/games/elden-ring/',
    poster: eldenRingPoster,
  },
  {
    title: 'Persona 5 Royal',
    year: '2019',
    genre: 'JRPG',
    rating: '4.5/5',
    creator: 'Atlus',
    href: 'https://backloggd.com/games/persona-5-royal/',
    poster: persona5Poster,
  },
];

export const SOCIAL_LINKS = [
  { name: 'Steam', href: 'https://steamcommunity.com/profiles/76561198847624087/', icon: 'steam' as const },
  { name: 'Goodreads', href: 'https://www.goodreads.com/user/show/182595097-bejo', icon: 'goodreads' as const },
  { name: 'Instagram', href: 'https://www.instagram.com/adnan._oktar/', icon: 'instagram' as const },
];
