
import React from 'react';
import type { MeditationData, Mood, TimeOfDay } from '../types';
import IconButton from './IconButton';

interface MeditationSessionProps {
  data: MeditationData;
  mood: Mood;
  timeOfDay: TimeOfDay;
  onBack: () => void;
}

const BackArrowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const ActivityCard: React.FC<{title: string; description: string; icon: string}> = ({ title, description, icon }) => (
    <div className="bg-black/30 backdrop-blur-lg p-5 rounded-2xl border border-white/10">
        <div className="flex items-center mb-3">
            <span className="text-2xl mr-3">{icon}</span>
            <h3 className="text-lg font-semibold text-cyan-300">{title}</h3>
        </div>
        <p className="text-gray-200">{description}</p>
    </div>
);


const MeditationSession: React.FC<MeditationSessionProps> = ({ data, mood, timeOfDay, onBack }) => {
  return (
    <div className="relative w-full h-full min-h-screen overflow-hidden animate-fade-in">
      <img src={data.imageUrl} alt={`Visual for ${mood.name} mood`} className="absolute inset-0 w-full h-full object-cover z-0" />
      <div className="absolute inset-0 bg-black/50 z-10"></div>
      
      <div className="relative z-20 flex flex-col h-full min-h-screen p-4 md:p-8">
        <header className="flex items-center justify-between w-full max-w-5xl mx-auto">
            <IconButton onClick={onBack} ariaLabel="Go back" className="bg-black/30">
                <BackArrowIcon />
            </IconButton>
            <div className={`flex items-center space-x-2 text-sm font-medium px-4 py-2 rounded-full bg-black/30 border border-white/10`}>
                <span className={`${mood.color}`}>{mood.icon}</span>
                <span className="text-white">{mood.name}</span>
                <span className="text-gray-400">/</span>
                <div className={`p-1 rounded-full bg-gradient-to-br ${timeOfDay.gradient} text-white`}>
                    {React.cloneElement(timeOfDay.icon, {className: "w-4 h-4"})}
                </div>
                <span className="text-white">{timeOfDay.name}</span>
            </div>
        </header>

        <main className="flex-grow flex flex-col justify-end w-full max-w-5xl mx-auto py-8">
          <div className="space-y-6">
            <ActivityCard title="Before You Begin" description={data.preActivity} icon="🧘‍♀️"/>
            
            <div className="text-center my-8">
                <button className="px-10 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold rounded-full shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-300">
                    Begin Meditation
                </button>
            </div>

            <ActivityCard title="After Your Session" description={data.postActivity} icon="✨"/>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MeditationSession;
