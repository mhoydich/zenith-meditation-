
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
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
)

const MoodSelector: React.FC<MoodSelectorProps> = ({ onSelect, onBack }) => {
  return (
    <div className="w-full max-w-md mx-auto p-4 animate-fade-in">
        <div className="relative flex items-center justify-center mb-8">
            <div className="absolute left-0">
                <IconButton onClick={onBack} ariaLabel="Go back">
                    <BackArrowIcon/>
                </IconButton>
            </div>
            <h2 className="text-3xl font-bold text-white text-center">How are you feeling?</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {MOODS.map((mood) => (
          <button
            key={mood.name}
            onClick={() => onSelect(mood)}
            className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-white/10 hover:bg-white/20 transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <div className="text-5xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                {mood.icon}
            </div>
            <span className={`text-lg font-semibold text-white`}>{mood.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoodSelector;
