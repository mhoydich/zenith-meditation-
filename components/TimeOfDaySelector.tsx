
import React from 'react';
import { TIMES_OF_DAY } from '../constants';
import type { TimeOfDay } from '../types';

interface TimeOfDaySelectorProps {
  onSelect: (timeOfDay: TimeOfDay) => void;
}

const TimeOfDaySelector: React.FC<TimeOfDaySelectorProps> = ({ onSelect }) => {
  return (
    <div className="w-full max-w-2xl mx-auto p-4 animate-fade-in">
      <h1 className="text-7xl font-heading text-white text-center mb-2 tracking-widest">ZENITH OS</h1>
      <p className="text-lg text-zinc-400 text-center mb-10 font-mono uppercase">Initiate Wellness Protocol</p>
      <div className="flex flex-col gap-4">
        {TIMES_OF_DAY.map((time) => (
          <button
            key={time.name}
            onClick={() => onSelect(time)}
            className={`group w-full flex items-center p-4 rounded-md bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 hover:border-amber-400 shadow-lg transform hover:scale-[1.02] transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-zinc-900`}
          >
            <div className={`flex-shrink-0 grid place-items-center w-12 h-12 rounded-md bg-gradient-to-br ${time.gradient} mr-5 text-white shadow-md group-hover:shadow-lg transition-shadow`}>
              {time.icon}
            </div>
            <div className="text-left">
              <span className="text-2xl font-heading tracking-wide text-white">{time.name}</span>
              <p className="text-sm text-zinc-400 font-mono">Select {time.name} Protocol</p>
            </div>
            <span className="ml-auto text-zinc-600 group-hover:text-amber-400 transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeOfDaySelector;