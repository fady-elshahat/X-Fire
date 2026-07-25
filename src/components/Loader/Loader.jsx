import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { theme } = useTheme();

  const isDark = theme === 'dark';

  useEffect(() => {
    // Progress simulation
    const duration = 2500; // 2.5 seconds
    const interval = 20;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(currentProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          onComplete();
        }, 400); // Wait a tiny bit at 100% before triggering exit
      }
    }, interval);

    // Interactive mouse parallax
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 30; // max 30px movement
      const y = (clientY / window.innerHeight - 0.5) * 30;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      clearInterval(timer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: isDark ? '#1C1C1C' : '#F9F8F6' }}
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      {/* Background Grid & Interactive Parallax Elements */}
      <div
        className="absolute inset-0 pointer-events-none transition-transform duration-700 ease-out"
        style={{
          backgroundImage: isDark
            ? 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)'
            : 'linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)',
          backgroundSize: '4rem 4rem',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, #000 20%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, #000 20%, transparent 100%)',
          transform: `translate(${mousePosition.x * -1}px, ${mousePosition.y * -1}px)`
        }}
      />

      {/* Central Animated Logo Container */}
      <motion.div
        className="relative z-10 flex flex-col items-center transition-transform duration-700 ease-out"
        style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
      >
        <div className="relative w-32 h-32 flex items-center justify-center mb-8">
          {/* Pulsing interactive rings */}
          <motion.div
            className="absolute inset-0 border border-accent/30 rounded-lg cursor-pointer hover:border-accent transition-colors"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5], rotate: [0, 45, 90] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-4 border border-accent/50 rounded-lg"
            animate={{ scale: [1, 1.1, 1], rotate: [0, -45, -90] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />

          {/* Core Logo */}
          <div className="w-16 h-16 bg-accent rounded-sm flex items-center justify-center relative overflow-hidden shadow-[0_0_30px_rgba(194,59,34,0.4)] hover:shadow-[0_0_50px_rgba(194,59,34,0.6)] transition-shadow cursor-pointer">
            <span className="text-white font-bold text-3xl leading-none font-inter tracking-tighter relative z-10">XF</span>
            {/* Scanning line over logo */}
            <motion.div
              className="absolute top-0 left-0 w-full h-[2px] bg-white/50 z-20"
              animate={{ y: [0, 64, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </div>

        {/* Brand Text */}
        <div className="text-center mb-8">
          <span
            className="font-inter font-bold text-2xl tracking-[0.2em] uppercase block mb-2 drop-shadow-lg"
            style={{ color: isDark ? '#EAEAEA' : '#222222' }}
          >
            X-Fire
          </span>
          <span className="text-xs font-semibold tracking-widest text-accent uppercase">
            Systems Initializing
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-64 max-w-full">
          <div
            className="flex justify-between text-[10px] font-mono mb-2 tracking-widest uppercase"
            style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}
          >
            <span>System Load</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div
            className="h-[2px] w-full rounded-full overflow-hidden relative"
            style={{ backgroundColor: isDark ? '#374151' : '#E5E7EB' }}
          >
            <div
              className="absolute top-0 left-0 h-full bg-accent transition-all duration-75 ease-out shadow-[0_0_10px_rgba(194,59,34,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Loader;
