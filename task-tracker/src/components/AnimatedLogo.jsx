import React, { useEffect, useState } from 'react';

const AnimatedLogo = () => {
  const [showCheckmark, setShowCheckmark] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowCheckmark(true);
      setTimeout(() => setShowCheckmark(false), 500);
    }, 3000);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative inline-block">
      {/* Animated rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute w-24 h-24 rounded-full border-4 border-blue-200 animate-ping opacity-75"></div>
        <div className="absolute w-20 h-20 rounded-full border-4 border-purple-200 animate-pulse"></div>
      </div>
      
      {/* Main logo container */}
      <div className="relative bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl p-4 shadow-2xl transform transition-all duration-300 hover:scale-105 cursor-pointer">
        <div className="relative">
          <svg 
            className="w-16 h-16 text-white"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
            />
          </svg>
          
          {/* Animated checkmark overlay */}
          {showCheckmark && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-2xl animate-fade-in-out">
              <svg className="w-12 h-12 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>
        
        {/* Decorative dots */}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
        <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-green-400 rounded-full"></div>
      </div>
    </div>
  );
};

export default AnimatedLogo;
