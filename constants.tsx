
import type { TimeOfDay, Mood } from './types';

// Time of Day Icons
const MorningIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);
const MiddayIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25V6.75m0 10.5V21.75m4.243-15.394L9.515 9.121m9.546 4.243-2.672-2.672m-4.242 9.546-2.672-2.672M3.121 9.121l2.672 2.672" />
    </svg>
);
const EveningIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m6.364.364l-.707.707M21 12h-1M4 12H3m3.343 7.657l-.707-.707m12.728 0l-.707.707M12 21V11a4 4 0 018 0v1H4v-1a4 4 0 018 0z" />
    </svg>
);
const NightIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);


// Mood Icons
const HappyIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const CalmIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
    </svg>
);
const StressedIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
);
const AnxiousIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 00-4.425 8.236 8.23 8.23 0 00-3.322 5.922 8.21 8.21 0 004.425-8.236 8.23 8.23 0 003.322-5.922c.5-3.483 3.463-5.963 6.962-5.963a8.98 8.98 0 015.362 2.214z" />
    </svg>
);
const FocusedIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
);
const TiredIcon = (props: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={props.className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
       <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" /> <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75L8.25 8.25" />
    </svg>
);

export const TIMES_OF_DAY: TimeOfDay[] = [
    { name: 'Morning', icon: <MorningIcon className="w-8 h-8" />, gradient: 'from-amber-400 to-amber-500' },
    { name: 'Mid-day', icon: <MiddayIcon className="w-8 h-8" />, gradient: 'from-sky-400 to-sky-500' },
    { name: 'Evening', icon: <EveningIcon className="w-8 h-8" />, gradient: 'from-indigo-400 to-indigo-500' },
    { name: 'Night', icon: <NightIcon className="w-8 h-8" />, gradient: 'from-zinc-500 to-zinc-600' },
];

const accentColor = 'text-amber-400';

export const MOODS: Mood[] = [
    { name: 'Happy', icon: <HappyIcon className="w-10 h-10" />, color: accentColor },
    { name: 'Calm', icon: <CalmIcon className="w-10 h-10" />, color: accentColor },
    { name: 'Stressed', icon: <StressedIcon className="w-10 h-10" />, color: accentColor },
    { name: 'Anxious', icon: <AnxiousIcon className="w-10 h-10" />, color: accentColor },
    { name: 'Focused', icon: <FocusedIcon className="w-10 h-10" />, color: accentColor },
    { name: 'Tired', icon: <TiredIcon className="w-10 h-10" />, color: accentColor },
];