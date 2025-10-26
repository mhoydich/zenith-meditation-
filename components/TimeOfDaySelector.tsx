
import React from 'react';
import { TIMES_OF_DAY } from '../constants';
import type { TimeOfDay } from '../types';

interface TimeOfDaySelectorProps {
  onSelect: (timeOfDay: TimeOfDay) => void;
}

const TimeOfDaySelector: React.FC<TimeOfDaySelectorProps> = ({ onSelect }) => {
  return (
    <div className="w-full max-w-2xl mx-auto p-4 animate-fade-in">
      <h2 className="text-3xl font-bold text-white text-center mb-2">Welcome to Zenith</h2>
      <p className="text-lg text-gray-300 text-center mb-8">What time of day is it?</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {TIMES_OF_DAY.map((time) => (
          <button
            key={time.name}
            onClick={() => onSelect(time)}
            className={`group flex items-center p-6 rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-white/10 hover:border-white/20 shadow-lg transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-cyan-400`}
          >
            <div className={`p-4 rounded-full bg-gradient-to-br ${time.gradient} mr-5 text-white shadow-md`}>
              {time.icon}
            </div>
            <span className="text-2xl font-semibold text-white">{time.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeOfDaySelector;
