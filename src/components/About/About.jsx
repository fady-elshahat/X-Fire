import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Layers, Settings, Building2, HardHat, Award } from 'lucide-react';
import { motion } from 'framer-motion';
const About = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <Settings size={28} className="text-accent" />,
      text: t('about.point1')
    },
    {
      icon: <Layers size={28} className="text-accent" />,
      text: t('about.point2')
    },
    {
      icon: <ShieldCheck size={28} className="text-accent" />,
      text: t('about.point3')
    }
  ];

  return (
    <section id="about" className="py-24 bg-surface-lightHover dark:bg-surface-darkHover relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-accent"></span>
              <span className="uppercase tracking-wider text-sm font-semibold text-accent">{t('nav.about')}</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-text-light dark:text-text-dark leading-tight">
              {t('about.title')}
            </h2>
            
            <p className="text-lg text-text-lightMuted dark:text-text-darkMuted mb-10 leading-relaxed">
              {t('about.description')}
            </p>
            
            <ul className="space-y-6">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-800 flex items-center justify-center flex-shrink-0 shadow-sm">
                    {feature.icon}
                  </div>
                  <span className="text-lg font-medium text-text-light dark:text-text-dark">{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Visual Concept */}
          <div className="w-full relative flex justify-center items-center">
            {/* px-8 on mobile gives room so rotating borders don't hit screen edges */}
            <div className="relative w-full max-w-[260px] sm:max-w-sm lg:max-w-md aspect-square mx-auto">
               {/* Background abstract protective layer */}
               <motion.div 
                 className="absolute inset-0 border-2 border-accent/20 rounded-2xl transform rotate-6"
                 animate={{ rotate: [6, 10, 6] }}
                 transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
               ></motion.div>
               
               {/* Foreground technical panel */}
               <motion.div 
                 className="absolute inset-0 border-2 border-accent/40 rounded-2xl bg-surface-light/50 dark:bg-surface-dark/50 flex items-center justify-center shadow-2xl"
                 style={{ WebkitBackdropFilter: 'blur(12px)', backdropFilter: 'blur(12px)' }}
                 animate={{ rotate: [-2, 2, -2] }}
                 transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
               >
                  <div className="w-3/4 h-3/4 border border-accent/30 rounded-full flex items-center justify-center relative overflow-hidden">
                     {/* Core Protection Glow */}
                     <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(194,59,34,0.1)_0%,transparent_70%)]"></div>
                     <Building2 size={110} strokeWidth={1} className="text-accent relative z-10" />
                     
                     {/* Animated abstract indicators */}
                     <motion.div 
                       className="absolute text-accent/60 top-1/3 right-1/4"
                       animate={{ scale: [1, 1.2, 1], opacity: [0.4, 1, 0.4] }}
                       transition={{ duration: 3, repeat: Infinity }}
                     >
                       <HardHat size={24} />
                     </motion.div>
                     <motion.div 
                       className="absolute text-accent/60 bottom-1/3 left-1/4"
                       animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.9, 0.3] }}
                       transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                     >
                       <Award size={28} />
                     </motion.div>
                     
                     {/* Scanning pulse effect */}
                     <motion.div
                       className="absolute inset-4 border-2 border-accent/20 rounded-full"
                       animate={{ scale: [0.8, 1.1, 0.8], opacity: [0, 0.6, 0] }}
                       transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                     />
                  </div>
               </motion.div>
               
               {/* Technical Labels — hidden on mobile, shown from sm up where there's room */}
               <div
                 className="hidden sm:block absolute top-1/4 bg-white dark:bg-surface-darkHover border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-text-lightMuted dark:text-text-darkMuted shadow-xl transform rotate-3 z-20"
                 style={{ insetInlineEnd: '-1.5rem' }}
               >
                 {t('graphics.infrastructure')}
               </div>
               <div
                 className="hidden sm:block absolute bottom-1/3 bg-white dark:bg-surface-darkHover border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-text-lightMuted dark:text-text-darkMuted shadow-xl transform -rotate-6 z-20"
                 style={{ insetInlineStart: '-2.5rem' }}
               >
                 {t('graphics.certified_experts')}
               </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
