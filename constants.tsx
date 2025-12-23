
import React from 'react';
import { Language, Module } from './types';

export const LANGUAGES = [
  { id: Language.SPANISH, flag: '🇪🇸', color: 'bg-red-500' },
  { id: Language.FRENCH, flag: '🇫🇷', color: 'bg-blue-600' },
  { id: Language.MANDARIN, flag: '🇨🇳', color: 'bg-yellow-500' },
  { id: Language.ENGLISH, flag: '🇬🇧', color: 'bg-blue-800' }
];

export const INITIAL_MODULES: Module[] = [
  {
    id: 'm1',
    title: 'Basics 1',
    description: 'Greetings and simple phrases',
    stages: [
      { id: 's1', title: 'Essential Greetings', type: 'lesson' },
      { id: 's2', title: 'Flashcards: People', type: 'flashcard' },
      { id: 's3', title: 'Quiz: Intro', type: 'quiz' }
    ]
  },
  {
    id: 'm2',
    title: 'Daily Life',
    description: 'Food, routines, and family',
    stages: [
      { id: 's4', title: 'The Kitchen', type: 'lesson' },
      { id: 's5', title: 'Quiz: Family', type: 'quiz' }
    ]
  }
];
