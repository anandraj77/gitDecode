import { useState, useEffect } from 'react';

export default function LoadingScreen({ currentStageIndex = 0 }) {
  const stages = [
    "Fetching profile metadata...",
    "Indexing public repositories...",
    "Analyzing programming language metrics...",
    "Building timeline history index...",
    "Compiling engineering profile dashboard..."
  ];

  const [displayIndex, setDisplayIndex] = useState(0);

  useEffect(() => {
    if (currentStageIndex > displayIndex) {
      const interval = setTimeout(() => {
        setDisplayIndex(prev => prev + 1);
      }, 300);
      return () => clearTimeout(interval);
    }
  }, [currentStageIndex, displayIndex]);

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center max-w-sm mx-auto px-6">
      {/* Muted Minimal Static Loading Bar */}
      <div className="w-full bg-zinc-900 h-0.5 overflow-hidden mb-6">
        <div 
          className="bg-zinc-400 h-full transition-all duration-300 ease-out"
          style={{ width: `${((displayIndex + 1) / stages.length) * 100}%` }}
        />
      </div>
      
      <div className="w-full space-y-2">
        {stages.map((stage, idx) => {
          const isCompleted = idx < displayIndex;
          const isActive = idx === displayIndex;
          
          return (
            <div 
              key={idx} 
              className={`flex items-center text-xs transition-opacity duration-200 ${
                isCompleted ? 'text-zinc-600' : isActive ? 'text-zinc-200' : 'text-zinc-800'
              }`}
            >
              <span className="w-4 select-none">
                {isCompleted ? '✓' : isActive ? '·' : ' '}
              </span>
              <p>{stage}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}