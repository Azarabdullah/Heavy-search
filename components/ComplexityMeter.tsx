import React from 'react';
import { ComplexityMeterProps } from '../types';

const ComplexityMeter: React.FC<ComplexityMeterProps> = ({ length, max }) => {
  const percentage = Math.min((length / max) * 100, 100);
  
  let colorClass = 'bg-green-500';
  if (percentage > 25) colorClass = 'bg-yellow-400';
  if (percentage > 60) colorClass = 'bg-orange-500';
  if (percentage >= 95) colorClass = 'bg-red-600';

  return (
    <div className="w-64 mt-8 bg-gray-200 rounded-full h-2.5 mx-auto overflow-hidden shadow-inner">
      <div 
        className={`h-2.5 rounded-full transition-all duration-300 ease-out ${colorClass}`} 
        style={{ width: `${percentage}%` }}
      ></div>
      <p className="text-center text-xs text-gray-400 mt-2 font-mono uppercase tracking-widest">
        Query Load
      </p>
    </div>
  );
};

export default ComplexityMeter;
