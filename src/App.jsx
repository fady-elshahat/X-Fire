import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Solutions from './components/Solutions/Solutions';
import Applications from './components/Applications/Applications';
import WhyUs from './components/WhyUs/WhyUs';
import Process from './components/Process/Process';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Loader from './components/Loader/Loader';

// Keyword-rich, language-aware page titles and meta descriptions
const SEO_META = {
  ar: {
    title: 'X-Fire | معالجة مواد لمقاومة الحريق — أنظمة سيجما في مصر',
    description:
      'X-Fire — حلول هندسية متخصصة للحماية السلبية من الحريق بأنظمة سيجما لمعالجة النسيج والخشب والكابلات والقش والإسفنج والجدران والحديد. نخدم المقاولين وشركات الضيافة والمطورين العقاريين في مصر.',
  },
  en: {
    title: 'X-Fire | Fire Resistance Treatment Company in Egypt — Sigma Systems',
    description:
      'X-Fire — Advanced passive fire protection engineering solutions using Sigma systems for textile, wood, cable, straw, foam, wall, and steel treatment. Serving contractors, hospitality, and developers in Egypt.',
  },
};

function AppContent() {
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [loading]);

  // Dynamically update <title> and <meta name="description"> on language change.
  // This compensates for the static index.html in our CSR setup.
  useEffect(() => {
    const lang = i18n.language === 'en' ? 'en' : 'ar';
    const { title, description } = SEO_META[lang];

    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
  }, [i18n.language]);

  return (
    <AnimatePresence mode="wait">
      {loading && <Loader key="loader" onComplete={() => setLoading(false)} />}
      
      <div
        className={`min-h-screen bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark transition-colors duration-300 ${
          loading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'
        }`}
      >
        <Header />
        <main>
          <Hero />
          <About />
          <Solutions />
          <Applications />
          <WhyUs />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
