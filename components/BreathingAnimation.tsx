
import React, { useState, useEffect } from 'react';

const breathingCycle = [
  { instruction: 'INHALE', duration: 4000, animation: 'breath-in' },
  { instruction: 'HOLD', duration: 4000, animation: 'breath-hold' },
  { instruction: 'EXHALE', duration: 6000, animation: 'breath-out' },
];

const BreathingAnimation: React.FC = () => {
  const [cycleIndex, setCycleIndex] = useState(0);

  useEffect(() => {
    const { duration } = breathingCycle[cycleIndex];
    const timer = setTimeout(() => {
      setCycleIndex((prevIndex) => (prevIndex + 1) % breathingCycle.length);
    }, duration);
    return () => clearTimeout(timer);
  }, [cycleIndex]);

  const currentCycle = breathingCycle[cycleIndex];

  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {/* Outer pulsating ring */}
      <div
        key={`${cycleIndex}-outer`}
        className="absolute w-full h-full rounded-full border-2 border-amber-400/40"
        style={{
            animationName: currentCycle.animation,
            animationDuration: `${currentCycle.duration}ms`,
            animationTimingFunction: 'ease-in-out',
            animationFillMode: 'forwards',
        }}
      />
      {/* Inner pulsating ring */}
      <div
        key={`${cycleIndex}-inner`}
        className="absolute w-2/3 h-2/3 rounded-full border border-amber-400/20"
        style={{
            animationName: currentCycle.animation,
            animationDuration: `${currentCycle.duration}ms`,
            animationTimingFunction: 'ease-in-out',
            animationFillMode: 'forwards',
            animationDelay: '150ms',
        }}
      />
      <div className="z-10 text-center animate-fade-in">
        <p key={currentCycle.instruction} className="text-3xl font-heading text-white tracking-wider">
            {currentCycle.instruction}
        </p>
      </div>
    </div>
  );
};

export default BreathingAnimation;