
import React from 'react';
import { MOODS } from '../constants';
import type { Mood } from '../types';
import IconButton from './IconButton';

interface MoodSelectorProps {
  onSelect: (mood: Mood) => void;
  onBack: () => void;
}

const BackArrowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
)

const MoodSelector: React.FC<MoodSelectorProps> = ({ onSelect, onBack }) => {
  return (
    <div className="w-full max-w-2xl mx-auto p-4 animate-fade-in">
        <div className="relative flex items-center justify-center mb-8">
            <div className="absolute left-0">
                <IconButton onClick={onBack} ariaLabel="Go back">
                    <BackArrowIcon/>
                </IconButton>
            </div>
            <h2 className="text-5xl font-heading text-white text-center tracking-wider">System Diagnostic</h2>
      </div>
      <p className="text-md text-zinc-400 text-center mb-8 font-mono uppercase">Select Current State</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {MOODS.map((mood) => (
          <button
            key={mood.name}
            onClick={() => onSelect(mood)}
            className={`group aspect-square flex flex-col items-center justify-center p-4 rounded-md bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 hover:border-amber-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-zinc-900`}
          >
            <div className={`text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300 ${mood.color}`}>
                {mood.icon}
            </div>
            <span className={`text-xl font-heading tracking-wide text-white`}>{mood.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoodSelector;