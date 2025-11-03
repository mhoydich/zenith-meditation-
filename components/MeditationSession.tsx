
import React, { useState } from 'react';
import type { MeditationData, Mood, TimeOfDay } from '../types';
import IconButton from './IconButton';
import BreathingAnimation from './BreathingAnimation';

interface MeditationSessionProps {
  data: MeditationData;
  mood: Mood;
  timeOfDay: TimeOfDay;
  onBack: () => void;
}

const BackArrowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);

const DiagnosticIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const SignOffIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10m-5 5s2-1 3-3m7.657 7.657A8 8 0 0017.657 7.343S17 9 15 10m5 5s-2-1-3-3" />
    </svg>
);

const ActivityCard: React.FC<{title: string; description: string; icon: React.ReactNode}> = ({ title, description, icon }) => (
    <div className="bg-zinc-900/70 backdrop-blur-lg p-4 rounded-md border border-zinc-800">
        <div className="flex items-center mb-2">
            <span className="text-amber-400 mr-3">{icon}</span>
            <h3 className="text-sm font-mono tracking-wider text-zinc-300 uppercase">{title}</h3>
        </div>
        <p className="text-zinc-200 text-lg">{description}</p>
    </div>
);

const MeditationSession: React.FC<MeditationSessionProps> = ({ data, mood, timeOfDay, onBack }) => {
  const [isSessionActive, setIsSessionActive] = useState(false);

  const handleBeginSession = () => setIsSessionActive(true);
  const handleEndSession = () => setIsSessionActive(false);

  return (
    <div className="relative w-full h-full min-h-screen overflow-hidden animate-fade-in">
      <div 
        className={`absolute inset-0 w-full h-full bg-cover bg-center z-0 transition-transform duration-1000 ease-in-out ${isSessionActive ? 'animate-kenburns' : ''}`} 
        style={{ backgroundImage: `url(${data.imageUrl})` }}
      />
      <div className="absolute inset-0 bg-black/70 z-10"></div>
      
      <div className="relative z-20 flex flex-col h-full min-h-screen p-4 md:p-6">
        <header className="flex items-center justify-between w-full max-w-6xl mx-auto">
            {!isSessionActive ? (
                <IconButton onClick={onBack} ariaLabel="Go back" className="bg-zinc-900/50">
                    <BackArrowIcon />
                </IconButton>
            ) : (
                <div className="w-12 h-12" /> // Spacer to keep chip aligned right
            )}
            <div className={`flex items-center space-x-2 text-sm px-4 py-2 rounded-md bg-zinc-900/50 border border-zinc-700`}>
                <span className={`${mood.color}`}>{React.cloneElement(mood.icon, {className: "w-5 h-5"})}</span>
                <span className="text-white font-medium">{mood.name}</span>
                <span className="text-zinc-600">/</span>
                <div className={`grid place-items-center w-5 h-5 rounded-full bg-gradient-to-br ${timeOfDay.gradient} text-white`}>
                    {React.cloneElement(timeOfDay.icon, {className: "w-3 h-3"})}
                </div>
                <span className="text-white font-medium">{timeOfDay.name}</span>
            </div>
        </header>

        <main className={`flex-grow flex flex-col items-center w-full max-w-lg mx-auto py-8 transition-all duration-500 ${isSessionActive ? 'justify-center' : 'justify-end'}`}>
          {isSessionActive ? (
            <div className="text-center animate-fade-in flex flex-col items-center">
                <BreathingAnimation />
                <button 
                    onClick={handleEndSession}
                    className="mt-16 px-8 py-3 bg-zinc-800/80 border border-zinc-700 backdrop-blur-sm text-white font-mono uppercase tracking-widest rounded-md shadow-lg hover:bg-zinc-700/80 hover:border-zinc-600 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 focus:ring-offset-black"
                >
                    End Protocol
                </button>
            </div>
          ) : (
            <div className="w-full space-y-5 animate-fade-in">
              <ActivityCard title="Pre-Session Diagnostic" description={data.preActivity} icon={<DiagnosticIcon />}/>
              
              <div className="text-center py-4">
                  <button 
                    onClick={handleBeginSession}
                    className="px-10 py-4 bg-amber-400 text-black font-bold uppercase tracking-widest rounded-md shadow-lg shadow-amber-500/20 hover:shadow-amber-400/40 hover:bg-amber-300 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-amber-300 focus:ring-offset-2 focus:ring-offset-black">
                      Begin Protocol
                  </button>
              </div>

              <ActivityCard title="Post-Session Sign-Off" description={data.postActivity} icon={<SignOffIcon />}/>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default MeditationSession;