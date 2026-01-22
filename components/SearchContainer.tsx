import React from 'react';
import { StressLevel, SearchProps } from '../types';

const SearchContainer: React.FC<SearchProps> = ({ value, onChange, level }) => {
  const isHeavy = level === StressLevel.HEAVY;
  const isStrained = level === StressLevel.STRAINED;
  const isCollapsed = level === StressLevel.COLLAPSED;

  // Calculate vertical drop based on state
  const getVerticalOffset = () => {
    if (isCollapsed) return 'translate-y-[280px] rotate-[-5deg]'; // Falls to floor
    if (isStrained) return 'translate-y-16'; // Pushed down hard
    if (isHeavy) return 'translate-y-6'; // Pushed down slightly
    return 'translate-y-0';
  };

  const getShakeClass = () => {
    if (isStrained) return 'animate-shake-heavy';
    if (isHeavy) return 'animate-shake-light';
    return '';
  };

  return (
    <div 
      className={`relative w-full max-w-lg mx-auto z-50 transition-all duration-500 ease-out ${getVerticalOffset()}`}
    >
      <div className={`relative ${getShakeClass()}`}>
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <svg aria-hidden="true" className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
        <input 
          type="text" 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ask a question..." 
          disabled={isCollapsed}
          autoFocus
          className={`
            block w-full p-4 pl-10 text-sm text-gray-900 
            bg-white border-2 border-gray-300 rounded-full 
            shadow-lg focus:ring-blue-500 focus:border-blue-500 
            outline-none transition-colors duration-300
            ${isStrained ? 'bg-red-50 border-red-200' : ''}
            ${isCollapsed ? 'bg-gray-200 border-gray-400 text-gray-500 cursor-not-allowed' : ''}
          `}
          style={{
             boxShadow: isStrained ? '0 10px 15px -3px rgba(0, 0, 0, 0.3)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        />
        {/* Weight visual indicators */}
        {isStrained && (
           <span className="absolute -right-4 -top-4 text-2xl animate-bounce">⚖️</span>
        )}
      </div>
    </div>
  );
};

export default SearchContainer;
