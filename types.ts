import type { ReactElement } from 'react';

export type AppStep = 'TIME_SELECTION' | 'MOOD_SELECTION' | 'MEDITATION';

export interface TimeOfDay {
  name: string;
  // FIX: Replaced JSX.Element with ReactElement to resolve "Cannot find namespace 'JSX'" error.
  icon: ReactElement;
  gradient: string;
}

export interface Mood {
  name: string;
  // FIX: Replaced JSX.Element with ReactElement to resolve "Cannot find namespace 'JSX'" error.
  icon: ReactElement;
  color: string;
}

export interface MeditationData {
  imageUrl: string;
  preActivity: string;
  postActivity: string;
}
