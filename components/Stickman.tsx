import React from 'react';
import { StressLevel, StickmanProps } from '../types';

const Stickman: React.FC<StickmanProps> = ({ level }) => {
  const isIdle = level === StressLevel.IDLE;
  const isHeavy = level === StressLevel.HEAVY;
  const isStrained = level === StressLevel.STRAINED;
  const isCollapsed = level === StressLevel.COLLAPSED;

  // Body Transforms
  // When collapsed, the body falls flat.
  const getBodyTransform = () => {
    if (isCollapsed) return "translate-y-40 rotate-90 origin-bottom opacity-0"; // Disappear when RIP shows up
    if (isStrained) return "translate-y-8"; // Squat deep
    if (isHeavy) return "translate-y-4"; // Squat slight
    return "translate-y-0";
  };

  const getHeadTransform = () => {
    if (isStrained) return "translate-y-5 animate-shake-heavy"; 
    if (isHeavy) return "translate-y-2 animate-shake-light";
    return "";
  };

  // ARM LOGIC: 
  // Shoulders are at the top of the torso. Arms pivot UPWARDS to hold the bar.
  // Rotations adjusted for the new higher position (closer to bar).
  // Wider angles (closer to -90/90) makes the arms look more bent/V-shaped to fit the gap.

  const getLeftArmRotation = () => {
    if (isStrained) return '-rotate-[130deg]'; // Buckling outward
    if (isHeavy) return '-rotate-[140deg]'; 
    return '-rotate-[150deg]'; // Default hold
  };

  const getRightArmRotation = () => {
    if (isStrained) return 'rotate-[130deg]';
    if (isHeavy) return 'rotate-[140deg]';
    return 'rotate-[150deg]';
  };

  const getArmShake = () => {
    if (isStrained) return 'animate-shake-heavy';
    return ''; 
  };

  return (
    <div className={`relative w-40 h-80 flex justify-center items-end select-none`}>
      
      {/* Container for physics/squatting - The Stickman Body */}
      <div className={`relative w-full h-full flex flex-col items-center justify-end transition-all duration-700 ${getBodyTransform()}`}>
        
        {/* Sweat Drops */}
        <div className={`absolute top-0 -right-4 opacity-0 ${isStrained ? 'opacity-100' : ''} transition-opacity duration-300`}>
          <div className="w-2 h-3 bg-blue-400 rounded-full rounded-tr-none animate-sweat-1 mb-1"></div>
          <div className="w-2 h-3 bg-blue-400 rounded-full rounded-tl-none animate-sweat-2 ml-2"></div>
        </div>

        {/* HEAD */}
        <div className={`w-14 h-14 border-4 border-black rounded-full bg-white z-20 absolute top-4 transition-transform duration-500 ${getHeadTransform()}`}>
             {/* Face expressions could go here */}
        </div>

        {/* TORSO */}
        <div className={`w-2 h-32 bg-black absolute top-[4.5rem] z-10 origin-bottom transition-all duration-500 
          ${isStrained ? 'h-28 translate-y-4' : ''} 
        `}></div>

        {/* ARMS Wrapper - Positioned at shoulders (Top of Torso) */}
        <div className="absolute top-[5rem] w-full h-0 z-0">
          
          {/* Left Arm Wrapper */}
          <div 
            className={`absolute right-[50%] mr-[4px] bottom-0 origin-bottom-right transition-all duration-500 ease-out ${getLeftArmRotation()}`}
          >
             {/* Left Arm Visual */}
             <div className={`w-1.5 h-24 bg-black rounded-full relative ${getArmShake()}`}>
                {/* HAND (Left) - Circle at tip - High Z-index to cover bar bottom line */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 bg-black rounded-full z-30 border-2 border-black"></div>
             </div>
          </div>

          {/* Right Arm Wrapper */}
          <div 
            className={`absolute left-[50%] ml-[4px] bottom-0 origin-bottom-left transition-all duration-500 ease-out ${getRightArmRotation()}`}
          >
             {/* Right Arm Visual */}
             <div className={`w-1.5 h-24 bg-black rounded-full relative ${getArmShake()}`}>
                {/* HAND (Right) - Circle at tip */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 bg-black rounded-full z-30 border-2 border-black"></div>
             </div>
          </div>

        </div>

        {/* LEGS Wrapper */}
        <div className="absolute bottom-28 w-full h-0 z-0">
           {/* Left Leg */}
           <div className={`absolute right-[50%] mr-[2px] top-0 w-1.5 h-28 bg-black origin-top rounded-full transition-all duration-500
            ${isIdle ? 'rotate-[20deg]' : ''}
            ${isHeavy ? 'rotate-[35deg]' : ''}
            ${isStrained ? 'rotate-[55deg]' : ''}
          `}></div>

           {/* Right Leg */}
           <div className={`absolute left-[50%] ml-[2px] top-0 w-1.5 h-28 bg-black origin-top rounded-full transition-all duration-500
            ${isIdle ? '-rotate-[20deg]' : ''}
            ${isHeavy ? '-rotate-[35deg]' : ''}
            ${isStrained ? '-rotate-[55deg]' : ''}
          `}></div>
        </div>
        
        {/* Shadow */}
        <div className={`w-32 h-3 bg-black/10 rounded-full absolute bottom-0 transition-all duration-500`}></div>

      </div>

      {/* RIP Tombstone - ABSOLUTELY CENTERED & VISIBLE & HIGH CONTRAST */}
      {/* Added z-50 and bg-gray-100 border to ensure it pops out against any background elements */}
      <div className={`absolute bottom-0 left-0 right-0 mx-auto flex flex-col items-center justify-end h-full z-50 pointer-events-none transition-all duration-1000 
        ${isCollapsed ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-50'}`}>
         
         <div className="relative group">
            {/* Stone */}
            <div className="w-32 h-40 bg-gray-800 border-4 border-gray-600 rounded-t-full flex flex-col items-center pt-8 shadow-2xl relative z-10">
                <span className="text-gray-200 text-4xl font-bold tracking-widest font-serif drop-shadow-md">R.I.P</span>
                <div className="w-20 h-0.5 bg-gray-500 mt-2 mb-3"></div>
                <span className="text-gray-400 text-xs font-mono tracking-widest">SYSTEM OVERLOAD</span>
            </div>
            {/* Base */}
            <div className="w-40 h-8 bg-gray-700 rounded-sm -ml-4 shadow-xl border-t border-gray-600 relative z-20"></div>
            
            {/* Decor */}
            <div className="absolute bottom-0 -left-6 text-3xl z-0 animate-bounce delay-700">🌿</div>
            <div className="absolute bottom-0 -right-6 text-3xl z-0 transform scale-x-[-1] animate-bounce delay-1000">🌿</div>
         </div>
      </div>

    </div>
  );
};

export default Stickman;
