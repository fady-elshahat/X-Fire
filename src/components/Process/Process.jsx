import React from 'react';
import { useTranslation } from 'react-i18next';
import { Search, ClipboardCheck, Lightbulb, Wrench } from 'lucide-react';

const Process = () => {
  const { t } = useTranslation();

  const steps = [
    { id: 'step1', icon: <Search size={32} /> },
    { id: 'step2', icon: <ClipboardCheck size={32} /> },
    { id: 'step3', icon: <Lightbulb size={32} /> },
    { id: 'step4', icon: <Wrench size={32} /> }
  ];

  return (
    <section className="py-24 bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-text-light dark:text-text-dark leading-tight">
            {t('process.title')}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-8 relative">
          {/* Connecting Line - Only visible on XL screens */}
          <div className="hidden xl:block absolute top-12 left-[12.5%] right-[12.5%] h-[2px] bg-gray-200 dark:bg-gray-800 z-0"></div>
          
          {steps.map((step, index) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full bg-surface-lightHover dark:bg-surface-darkHover border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 group-hover:border-accent group-hover:text-accent transition-all duration-300 mb-6 shadow-sm relative">
                <span className="absolute -top-3 -end-3 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm shadow-md">
                  {index + 1}
                </span>
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-text-light dark:text-text-dark group-hover:text-accent transition-colors">
                {t(`process.${step.id}.title`)}
              </h3>
              <p className="text-text-lightMuted dark:text-text-darkMuted leading-relaxed max-w-xs mx-auto">
                {t(`process.${step.id}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
