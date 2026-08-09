import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Shield, Flame } from 'lucide-react';

const Hero = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Architectural Elements — purely decorative, hidden from screen readers */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-light dark:to-surface-dark z-10" />
        
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)',
            backgroundSize: '4rem 4rem',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)',
            maskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)',
          }}
        />
        
        {/* Abstract structural lines animation */}
        <motion.div 
          className="absolute top-1/4 w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] border border-accent/20 rounded-full"
          style={{ insetInlineEnd: '10%' }}
          animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute top-1/4 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] border border-accent/10 rounded-full"
          style={{ insetInlineEnd: '15%' }}
          animate={{ scale: [1, 1.1, 1], rotate: [0, -5, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="max-w-3xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6" aria-hidden="true">
              <span className="w-12 h-[2px] bg-accent"></span>
              <span className="uppercase tracking-widest text-sm font-semibold text-accent">{t('graphics.brand')}</span>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-text-light dark:text-text-dark"
            >
              {t('hero.title')}
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-text-lightMuted dark:text-text-darkMuted mb-10 max-w-2xl leading-relaxed"
            >
              {t('hero.subtitle')}
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#solutions" 
                className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-medium hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-accent"
              >
                {t('hero.cta_primary')}
              </a>
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-gray-300 dark:border-gray-600 hover:border-text-light dark:hover:border-text-dark font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                {t('hero.cta_secondary')}
              </a>
            </motion.div>
          </motion.div>

          {/* Custom SVG Graphic for Large Screens — purely decorative */}
          <motion.div 
            className="hidden lg:flex justify-center items-center relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            aria-hidden="true"
          >
            <div className="relative w-full max-w-md aspect-square">
               {/* Background abstract protective layer */}
               <motion.div 
                 className="absolute inset-0 border-2 border-accent/20 rounded-2xl transform rotate-6"
                 animate={{ rotate: [6, 10, 6] }}
                 transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
               ></motion.div>
               
               {/* Foreground technical panel */}
               <motion.div 
                 className="absolute inset-0 border-2 border-accent/40 rounded-2xl bg-surface-light/50 dark:bg-surface-dark/50 flex items-center justify-center"
                 style={{ WebkitBackdropFilter: 'blur(12px)', backdropFilter: 'blur(12px)' }}
                 animate={{ rotate: [-3, 0, -3] }}
                 transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
               >
                  <div className="w-3/4 h-3/4 border border-accent/30 rounded-full flex items-center justify-center relative overflow-hidden">
                     {/* Core Protection Glow */}
                     <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(194,59,34,0.15)_0%,transparent_70%)]"></div>
                     <Shield size={140} strokeWidth={1} className="text-accent relative z-10" />
                     
                     {/* Animated abstract fire particles being blocked */}
                     <motion.div 
                       className="absolute text-accent/40 top-1/4 right-1/4"
                       animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
                       transition={{ duration: 3, repeat: Infinity }}
                     >
                       <Flame size={24} />
                     </motion.div>
                     <motion.div 
                       className="absolute text-accent/40 bottom-1/4 left-1/4"
                       animate={{ y: [0, 20, 0], opacity: [0.3, 0.8, 0.3] }}
                       transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                     >
                       <Flame size={32} />
                     </motion.div>
                     
                     {/* Scanning line effect */}
                     <motion.div
                       className="absolute top-0 left-0 w-full h-[2px] bg-accent/30"
                       animate={{ y: [0, 300, 0] }}
                       transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                     />
                  </div>
               </motion.div>
               
               {/* Technical Labels */}
               <div
                 className="absolute top-1/4 bg-white dark:bg-surface-darkHover border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-text-lightMuted dark:text-text-darkMuted shadow-xl transform rotate-6 z-20"
                 style={{ insetInlineEnd: '-1.5rem' }}
               >
                 {t('graphics.sigma_coating')}
               </div>
               <div
                 className="absolute bottom-1/3 bg-white dark:bg-surface-darkHover border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-text-lightMuted dark:text-text-darkMuted shadow-xl transform -rotate-3 z-20"
                 style={{ insetInlineStart: '-2.5rem' }}
               >
                 {t('graphics.fire_resistance')}
               </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator — decorative only */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-text-lightMuted dark:text-text-darkMuted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        aria-hidden="true"
      >
        <span className="text-xs uppercase tracking-widest">{t('graphics.scroll')}</span>
        <motion.div 
          className="w-[1px] h-12 bg-gradient-to-b from-current to-transparent"
          animate={{ height: [0, 48, 0], y: [0, 24, 48] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
