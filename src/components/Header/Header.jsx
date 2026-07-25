import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../context/ThemeContext';
import { Menu, X, Moon, Sun, Globe } from 'lucide-react';

const Header = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
  };

  const navLinks = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.solutions'), href: '#solutions' },
    { name: t('nav.applications'), href: '#applications' },
    { name: t('nav.why_us'), href: '#why-us' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 select-none ${isScrolled ? 'bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
            <span className="text-white font-bold text-xl leading-none font-inter tracking-tighter">XF</span>
          </div>
          <span className="font-inter font-bold text-xl tracking-wide uppercase dark:text-white">X-Fire</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-sm font-medium hover:text-accent transition-colors duration-200">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 ms-4 ps-4 border-s border-gray-300 dark:border-gray-700">
            <button onClick={toggleLanguage} className="flex items-center gap-1 text-sm font-medium hover:text-accent transition-colors" aria-label="Toggle language">
              <Globe size={18} />
              <span className="font-inter font-medium">{i18n.language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass-panel border-t border-gray-200 dark:border-gray-800 flex flex-col py-4 px-6 gap-4 shadow-lg">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-lg font-medium hover:text-accent transition-colors py-2 border-b border-gray-100 dark:border-gray-800"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button onClick={() => { toggleLanguage(); setIsMobileMenuOpen(false); }} className="flex items-center gap-2 text-lg font-medium hover:text-accent py-2">
            <Globe size={20} />
            <span>{i18n.language === 'ar' ? 'Switch to English' : 'التبديل للعربية'}</span>
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
