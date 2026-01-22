import React, { useState, useEffect } from 'react';
import Stickman from './components/Stickman';
import SearchContainer from './components/SearchContainer';
import ComplexityMeter from './components/ComplexityMeter';
import { getStressLevel, THRESHOLDS } from './constants';
import { StressLevel } from './types';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [level, setLevel] = useState<StressLevel>(StressLevel.IDLE);

  // Update stress level based on input length
  useEffect(() => {
    const newLevel = getStressLevel(inputText.length);
    setLevel(newLevel);
  }, [inputText]);

  const handleReset = () => {
    setInputText('');
  };

  // Determine Z-Index to ensure RIP stone (inside Stickman) appears ON TOP of the fallen search bar
  const stickmanZIndex = level === StressLevel.COLLAPSED ? 'z-30' : 'z-10';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center pt-20 overflow-hidden relative">
      
      {/* Header Info */}
      <div className="text-center mb-10 z-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 tracking-tight">Heavy Search</h1>
        <p className="text-gray-500 text-sm">Ideally, keep it short.</p>
      </div>

      {/* Main Interaction Area - Relative container to position stickman under search bar */}
      <div className="relative w-full max-w-2xl h-[400px] flex flex-col items-center">
        
        {/* The Search Bar (The Weight) - Default Z-20 */}
        <div className="w-full px-4 absolute top-0 z-20">
          <SearchContainer 
            value={inputText} 
            onChange={setInputText} 
            level={level} 
          />
        </div>

        {/* The Stickman (The Support) 
            Moved up to top-[3.5rem] to ensure hands clearly overlap/hold the bar.
            Z-Index dynamically changes to ensure RIP tombstone is visible on collapse.
        */}
        <div className={`absolute top-[3.5rem] ${stickmanZIndex} transform scale-125 origin-top transition-all duration-300`}>
           <Stickman level={level} />
        </div>

      </div>

      {/* Footer / Controls */}
      <div className="mt-4 z-10 flex flex-col items-center space-y-6">
        
        <ComplexityMeter length={inputText.length} max={THRESHOLDS.COLLAPSED + 5} />

        {level === StressLevel.COLLAPSED && (
          <div className="text-center animate-pulse">
            <p className="text-red-600 font-bold text-lg mb-2">
              "This system assumed users would stop asking."
            </p>
            <button 
              onClick={handleReset}
              className="px-6 py-2 bg-black text-white rounded-lg shadow hover:bg-gray-800 transition-colors text-sm font-semibold"
            >
              Reboot System
            </button>
          </div>
        )}

        <div className="text-xs text-gray-300 fixed bottom-4">
          Character Count: {inputText.length}
        </div>
      </div>
    </div>
  );
};

export default App;
