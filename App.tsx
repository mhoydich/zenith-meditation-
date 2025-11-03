
import React, { useState, useCallback } from 'react';
import type { AppStep, TimeOfDay, Mood, MeditationData } from './types';
import TimeOfDaySelector from './components/TimeOfDaySelector';
import MoodSelector from './components/MoodSelector';
import MeditationSession from './components/MeditationSession';
import LoadingSpinner from './components/LoadingSpinner';
import { generateMeditationContent } from './services/geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('TIME_SELECTION');
  const [selectedTime, setSelectedTime] = useState<TimeOfDay | null>(null);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [meditationData, setMeditationData] = useState<MeditationData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTimeSelect = (time: TimeOfDay) => {
    setSelectedTime(time);
    setStep('MOOD_SELECTION');
  };
  
  const handleMoodSelect = useCallback(async (mood: Mood) => {
    if (!selectedTime) return;
    setSelectedMood(mood);
    setStep('MEDITATION');
    setIsLoading(true);
    setError(null);
    try {
      const data = await generateMeditationContent(mood.name, selectedTime.name);
      setMeditationData(data);
    } catch (err) {
      setError('Sorry, we couldn\'t assemble your session. Please try again.');
      // Reset to mood selection on error
      setStep('MOOD_SELECTION');
    } finally {
      setIsLoading(false);
    }
  }, [selectedTime]);

  const reset = () => {
    setStep('TIME_SELECTION');
    setSelectedTime(null);
    setSelectedMood(null);
    setMeditationData(null);
    setError(null);
    setIsLoading(false);
  };

  const backToTimeSelection = () => {
    setStep('TIME_SELECTION');
    setSelectedTime(null);
  };

  const backToMoodSelection = () => {
    setStep('MOOD_SELECTION');
    setMeditationData(null);
  }

  const renderContent = () => {
    if (step === 'MEDITATION' && isLoading) {
      return (
        <div className="text-center text-white">
          <LoadingSpinner />
          <p className="mt-4 text-2xl font-heading tracking-wider">Calibrating Wellness Matrix...</p>
          <p className="text-sm text-zinc-400 font-mono">GENERATING VISUALS</p>
        </div>
      );
    }
    
    if (step === 'MEDITATION' && meditationData && selectedMood && selectedTime) {
      return <MeditationSession data={meditationData} mood={selectedMood} timeOfDay={selectedTime} onBack={backToMoodSelection} />;
    }

    if (step === 'MOOD_SELECTION') {
      return <MoodSelector onSelect={handleMoodSelect} onBack={backToTimeSelection} />;
    }

    return <TimeOfDaySelector onSelect={handleTimeSelect} />;
  };

  return (
    <div className="custom-bg text-white min-h-screen flex flex-col items-center justify-center transition-colors duration-500">
      {error && (
        <div className="absolute top-4 bg-zinc-800 border border-red-500 text-white p-3 rounded-md shadow-lg animate-fade-in flex items-center space-x-4">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="font-bold text-red-500 hover:text-red-400">X</button>
        </div>
      )}
      {!(step === 'MEDITATION' && meditationData) && (
        <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen">
          {renderContent()}
        </div>
      )}
      {(step === 'MEDITATION' && meditationData) && renderContent()}
    </div>
  );
};

export default App;