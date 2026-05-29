import { useState, useEffect } from 'react';
import { Leaf, Sparkles, Trophy, Flame, Zap } from 'lucide-react';

const AnimatedHabitHeader = () => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [particles, setParticles] = useState([]);
  
  // Generate floating particles
  useEffect(() => {
    const newParticles = [];
    for (let i = 0; i < 20; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
      });
    }
    setParticles(newParticles);
  }, []);
  
  const handleMouseMove = (e) => {
    if (!isHovered) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setRotation({ x, y });
  };
  
  return (
    <div className="text-center mb-12">
      {/* 3D Logo Container */}
      <div 
        className="relative inline-block mb-6 perspective-1000"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setRotation({ x: 0, y: 0 });
        }}
        onMouseMove={handleMouseMove}
      >
        {/* Floating particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-green-400 rounded-full opacity-0 animate-float-particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
            }}
          />
        ))}
        
        {/* Glow effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur-2xl opacity-50 animate-pulse"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-xl opacity-30 animate-pulse-slow"></div>
        
        {/* Main logo with 3D transform */}
        <div 
          className="relative bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-full p-6 shadow-2xl cursor-pointer transition-all duration-300 hover:shadow-glow"
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${isHovered ? 1.05 : 1})`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          {/* Animated rings */}
          <div className="absolute inset-0 rounded-full border-4 border-green-300 animate-ping opacity-75"></div>
          <div className="absolute inset-2 rounded-full border-4 border-emerald-300 animate-pulse"></div>
          <div className="absolute inset-4 rounded-full border-4 border-teal-300 animate-bounce-slow"></div>
          
          {/* Logo icon */}
          <div className="relative">
            <Leaf className="w-16 h-16 text-white animate-float" />
            
            {/* Animated sparkles */}
            <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-yellow-400 animate-pulse" />
            <Flame className="absolute -bottom-2 -left-2 w-5 h-5 text-orange-400 animate-bounce-slow" />
            <Trophy className="absolute top-1/2 -right-8 w-5 h-5 text-yellow-500 animate-float" style={{ animationDelay: '0.5s' }} />
            <Zap className="absolute top-1/2 -left-8 w-5 h-5 text-yellow-400 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
          
          {/* Progress ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="45%"
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="4"
            />
            <circle
              cx="50%"
              cy="50%"
              r="45%"
              fill="none"
              stroke="white"
              strokeWidth="4"
              strokeDasharray={`${2 * Math.PI * 45}`}
              strokeDashoffset={`${2 * Math.PI * 45 * (1 - 0.85)}`}
              className="animate-spin-slow"
            />
          </svg>
        </div>
        
        {/* Shine effect on hover */}
        {isHovered && (
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white via-transparent to-transparent opacity-30 animate-shine"></div>
        )}
      </div>
      
      {/* Animated title with gradient */}
      <div className="relative">
        <h1 className="text-5xl md:text-7xl font-bold mb-3 relative">
          <span className="bg-gradient-to-r from-green-600 via-emerald-500 to-green-600 dark:from-green-400 dark:via-emerald-400 dark:to-green-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
            Habit Tracker
          </span>
        </h1>
        
        {/* Animated underline with progress */}
        <div className="relative h-1 w-48 mx-auto overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 animate-slide-right"></div>
        </div>
      </div>
      
      {/* Typing animation for subtitle */}
      <p className="text-gray-600 dark:text-gray-300 text-lg mt-6 inline-block overflow-hidden whitespace-nowrap border-r-2 border-green-500 animate-typing">
        Build better habits, one day at a time
      </p>
      
      {/* Decorative floating elements */}
      <div className="flex justify-center gap-4 mt-8">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce-slow"></div>
        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce-slow" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce-slow" style={{ animationDelay: '0.4s' }}></div>
        <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce-slow" style={{ animationDelay: '0.6s' }}></div>
        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce-slow" style={{ animationDelay: '0.8s' }}></div>
      </div>
    </div>
  );
};

export default AnimatedHabitHeader;
