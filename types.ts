
export enum Language {
  SPANISH = 'Spanish',
  FRENCH = 'French',
  MANDARIN = 'Mandarin',
  ENGLISH = 'English'
}

export type Theme = 'light' | 'dark';

export interface UserProgress {
  name?: string;
  nationality?: string;
  selectedLanguage: Language;
  level: number;
  streak: number;
  xp: number;
  completedModules: string[];
  lastStudyDate: string;
  theme?: Theme;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  pronunciation?: string;
  example?: string;
}

export interface QuizQuestion {
  id: string;
  type: 'reading' | 'writing' | 'speaking' | 'listening';
  question: string;
  options?: string[];
  answer: string;
  audioUrl?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  stages: Stage[];
}

export interface Stage {
  id: string;
  title: string;
  type: 'lesson' | 'quiz' | 'flashcard';
  content?: string;
}
