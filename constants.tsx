
import type { TimeOfDay, Mood } from './types';

export const SunIcon = (props: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

export const CloudSunIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 15.45v.001A3.75 3.75 0 0 0 6.75 19.2h10.5a3.75 3.75 0 0 0 1.636-7.012a4.5 4.5 0 0 0-8.29-2.394A3.75 3.75 0 0 0 6.75 12.3v.001a3.75 3.75 0 0 0-3.75 3.15Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25V6.75m0 10.5V21.75m4.243-15.394L9.515 9.121m9.546 4.243-2.672-2.672m-4.242 9.546-2.672-2.672M3.121 9.121l2.672 2.672" />
    </svg>
);

export const SunsetIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
    </svg>
);

export const MoonIcon = (props: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

export const TIMES_OF_DAY: TimeOfDay[] = [
  { name: 'Morning', icon: <SunIcon className="w-8 h-8" />, gradient: 'from-amber-400 to-yellow-500' },
  { name: 'Mid-day', icon: <CloudSunIcon className="w-8 h-8" />, gradient: 'from-cyan-400 to-blue-500' },
  { name: 'Evening', icon: <SunsetIcon className="w-8 h-8" />, gradient: 'from-orange-500 to-red-600' },
  { name: 'Night', icon: <MoonIcon className="w-8 h-8" />, gradient: 'from-indigo-500 to-purple-600' },
];

export const MOODS: Mood[] = [
  { name: 'Happy', icon: <span className="text-3xl">😊</span>, color: 'text-yellow-400' },
  { name: 'Calm', icon: <span className="text-3xl">😌</span>, color: 'text-blue-400' },
  { name: 'Stressed', icon: <span className="text-3xl">😩</span>, color: 'text-red-400' },
  { name: 'Anxious', icon: <span className="text-3xl">😟</span>, color: 'text-purple-400' },
  { name: 'Focused', icon: <span className="text-3xl">🎯</span>, color: 'text-green-400' },
  { name: 'Tired', icon: <span className="text-3xl">😴</span>, color: 'text-gray-400' },
];
