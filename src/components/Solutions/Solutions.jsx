import React from 'react';
import { useTranslation } from 'react-i18next';
import { Shirt, TreePine, Cable, Wheat, Sofa, BrickWall, Box } from 'lucide-react';

const Solutions = () => {
  const { t, i18n } = useTranslation();

  const categories = [
    { id: 'textile', icon: <Shirt size={32} /> },
    { id: 'wood', icon: <TreePine size={32} /> },
    { id: 'cables', icon: <Cable size={32} /> },
    { id: 'straw', icon: <Wheat size={32} /> },
    { id: 'foam', icon: <Sofa size={32} /> },
    { id: 'walls', icon: <BrickWall size={32} /> },
    { id: 'steel', icon: <Box size={32} /> }
  ];

  return (
    <section id="solutions" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-accent"></span>
            <span className="uppercase tracking-wider text-sm font-semibold text-accent">{t('nav.solutions')}</span>
            <span className="w-8 h-[2px] bg-accent"></span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-text-light dark:text-text-dark leading-tight">
            {t('solutions.title')}
          </h2>
          <p className="text-lg text-text-lightMuted dark:text-text-darkMuted">
            {t('solutions.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              className="bg-surface-lightHover dark:bg-surface-darkHover border border-gray-200 dark:border-gray-800 p-5 sm:p-6 md:p-8 rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-accent/30 group"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-lg flex items-center justify-center text-accent mb-5 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300 shadow-sm">
                {cat.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 text-text-light dark:text-text-dark group-hover:text-accent transition-colors">
                {t(`solutions.categories.${cat.id}.name`)}
              </h3>
              <div className="mb-4">
                <p className="text-sm font-semibold text-text-lightMuted dark:text-gray-400 uppercase tracking-wide mb-1 opacity-80">
                  {i18n?.language === 'ar' ? 'يحمي:' : 'Protects:'}
                </p>
                <p className="text-text-light dark:text-text-dark font-medium">
                  {t(`solutions.categories.${cat.id}.protects`)}
                </p>
              </div>
              <div className="h-[1px] w-full bg-gray-200 dark:bg-gray-800 my-4"></div>
              <p className="text-text-lightMuted dark:text-text-darkMuted leading-relaxed">
                {t(`solutions.categories.${cat.id}.benefit`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
