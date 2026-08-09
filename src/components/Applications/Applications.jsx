import React from 'react';
import { useTranslation } from 'react-i18next';
import { Hotel, Store, Home, Factory, Zap, Building2 } from 'lucide-react';

const Applications = () => {
  const { t } = useTranslation();

  const contexts = [
    { id: 'hospitality', icon: <Hotel size={40} strokeWidth={1.5} /> },
    { id: 'commercial', icon: <Store size={40} strokeWidth={1.5} /> },
    { id: 'residential', icon: <Home size={40} strokeWidth={1.5} /> },
    { id: 'industrial', icon: <Factory size={40} strokeWidth={1.5} /> },
    { id: 'electrical', icon: <Zap size={40} strokeWidth={1.5} /> },
    { id: 'architectural', icon: <Building2 size={40} strokeWidth={1.5} /> }
  ];

  return (
    <section id="applications" className="py-24 bg-surface-lightHover dark:bg-surface-darkHover border-y border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4" aria-hidden="true">
              <span className="w-8 h-[2px] bg-accent"></span>
              <span className="uppercase tracking-wider text-sm font-semibold text-accent">{t('nav.applications')}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-text-light dark:text-text-dark leading-tight max-w-2xl">
              {t('applications.title')}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {contexts.map((ctx) => (
            <div 
              key={ctx.id} 
              className="bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-800 p-4 sm:p-6 md:p-8 rounded-xl flex flex-col items-center text-center group hover:border-accent/50 transition-colors"
            >
              {/*
                The icon is purely decorative here — the h3 text label below it
                is the accessible name for this card. aria-hidden prevents
                screen readers from double-announcing redundant content.
              */}
              <div
                className="text-gray-400 dark:text-gray-500 group-hover:text-accent transition-colors mb-4 transform group-hover:scale-110 duration-300"
                aria-hidden="true"
              >
                {ctx.icon}
              </div>
              <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-text-light dark:text-text-dark">
                {t(`applications.${ctx.id}`)}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Applications;
