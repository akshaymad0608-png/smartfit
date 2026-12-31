export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Workout {
  id: string;
  name: string;
  slug: string;
  category: string;
  difficulty: Difficulty;
  durationMin: number;
  calories: number;
  equipment: string[];
  muscles: string[];
  focus: string;
  summary: string;
  image: string;
  benefits: string[];
  instructions: string[];
  tips: string[];
  /** Demo clips for this workout (public/videos), each with a poster in public/images/posters. */
  videos?: { title: string; src: string; motion?: string; muscles?: string[] }[];
  /** Other category filters this workout also belongs to, so no filter on /workouts is empty. */
  alsoIn?: string[];
  /** Muscle-group keys (data/muscles.ts) this workout mainly trains. */
  focusMuscles?: string[];
  /** Yoga pose ids (data/yogaPoses.ts) taught in this workout, in order. */
  poses?: string[];
}

export interface WorkoutCategory {
  key: string;
  label: string;
  description: string;
  accent: 'primary' | 'secondary' | 'accent';
}

export interface ProgramExercise {
  name: string;
  sets: string;
  reps: string;
  rest?: string;
  note?: string;
}

export interface ProgramDay {
  day: string;
  focus: string;
  exercises: ProgramExercise[];
}

export interface ProgramPhase {
  name: string;
  goal: string;
  days: ProgramDay[];
}

/** The full written plan behind a program: who it is for, the sessions, and how to progress. */
export interface ProgramPlan {
  overview: string;
  whoFor: string[];
  notFor: string[];
  equipment: string[];
  warmup: string[];
  phases: ProgramPhase[];
  progression: string;
  tips: string[];
  safety: string;
  faqs: Faq[];
  /** Slugs of blog posts to link from the program page. */
  related?: string[];
}

export interface Program {
  id: string;
  title: string;
  slug: string;
  goal: string;
  level: Difficulty;
  weeks: number;
  daysPerWeek: number;
  summary: string;
  image: string;
  highlights: string[];
  featured?: boolean;
  /** Week-by-week sessions, progression rules and FAQs. */
  plan?: ProgramPlan;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  /** Optional table shown under the paragraphs. The first column is the row label. */
  table?: { caption: string; head: string[]; rows: string[][] };
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  readMinutes: number;
  author: string;
  category: string;
  tags: string[];
  image: string;
  /** Full article body, section by section. Optional so nothing breaks if a post ever ships without one. */
  body?: BlogSection[];
  /** Date of the last real change to the text, when it differs from `date`. */
  updated?: string;
  faqs?: Faq[];
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}
