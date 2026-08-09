import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Shirt, TreePine, Cable, Wheat, Sofa, BrickWall, Box, ChevronDown } from 'lucide-react';

const Solutions = () => {
  const { t, i18n } = useTranslation();
  const [openCategory, setOpenCategory] = useState(null);

  const categories = [
    { id: 'textile', icon: Shirt },
    { id: 'wood', icon: TreePine },
    { id: 'cables', icon: Cable },
    { id: 'straw', icon: Wheat },
    { id: 'foam', icon: Sofa },
    { id: 'walls', icon: BrickWall },
    { id: 'steel', icon: Box }
  ];

  const toggleCategory = (id) => {
    setOpenCategory(prev => prev === id ? null : id);
  };

  return (
    <section id="solutions" className="py-16 md:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4" aria-hidden="true">
            <span className="w-8 h-[2px] bg-accent"></span>
            <span className="uppercase tracking-wider text-sm font-semibold text-accent">{t('nav.solutions')}</span>
            <span className="w-8 h-[2px] bg-accent"></span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-text-light dark:text-text-dark leading-tight">
            {t('solutions.title')}
          </h2>
          <p className="text-base md:text-lg text-text-lightMuted dark:text-text-darkMuted">
            {t('solutions.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-8">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            const isOpen = openCategory === cat.id;
            const categoryName = t(`solutions.categories.${cat.id}.name`);
            const contentId = `solutions-content-${cat.id}`;

            return (
              <div 
                key={cat.id} 
                className={`bg-surface-lightHover dark:bg-surface-darkHover border border-gray-200 dark:border-gray-800 p-3.5 sm:p-5 md:p-8 rounded-xl transition-all duration-300 hover:shadow-xl hover:border-accent/30 group ${
                  isOpen ? 'border-accent/50 shadow-md' : ''
                }`}
              >
                {/* Clickable Header — now a <button> for full keyboard accessibility */}
                <button 
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  className="w-full text-start cursor-pointer md:cursor-default select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-3 md:mb-5">
                    <div
                      className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-lg flex items-center justify-center text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300 shadow-sm shrink-0"
                      aria-hidden="true"
                    >
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" aria-hidden="true" />
                    </div>

                    {/* Chevron Indicator on mobile — purely decorative */}
                    <div className="md:hidden text-accent p-1" aria-hidden="true">
                      <ChevronDown 
                        className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-accent' : 'text-gray-400'}`} 
                      />
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-lg md:text-2xl font-bold text-text-light dark:text-text-dark group-hover:text-accent transition-colors text-start">
                    {categoryName}
                  </h3>
                </button>

                {/* Accordion content: collapsible on mobile, always visible on desktop */}
                <div
                  id={contentId}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen 
                      ? 'grid-rows-[1fr] opacity-100 mt-2 md:mt-0' 
                      : 'grid-rows-[0fr] opacity-0 md:grid-rows-[1fr] md:opacity-100'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="h-[1px] w-full bg-gray-200 dark:bg-gray-800 my-3 md:my-4" aria-hidden="true"></div>
                    
                    <div className="mb-3 md:mb-4">
                      <p className="text-[11px] sm:text-xs font-semibold text-text-lightMuted dark:text-gray-400 uppercase tracking-wide mb-1 opacity-80">
                        {i18n?.language === 'ar' ? 'يحمي:' : 'Protects:'}
                      </p>
                      <p className="text-xs sm:text-sm md:text-base text-text-light dark:text-text-dark font-medium leading-snug">
                        {t(`solutions.categories.${cat.id}.protects`)}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm md:text-base text-text-lightMuted dark:text-text-darkMuted leading-relaxed">
                      {t(`solutions.categories.${cat.id}.benefit`)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
