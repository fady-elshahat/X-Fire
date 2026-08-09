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

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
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

  const isAr = i18n.language === 'ar';

  // Descriptive aria-label for language toggle (says what you SWITCH TO)
  const langToggleLabel = isAr ? 'Switch to English' : 'التبديل إلى العربية';

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 select-none ${
        isScrolled
          ? 'bg-surface-light/95 dark:bg-surface-dark/95 shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
      style={{
        WebkitBackdropFilter: isScrolled ? 'blur(12px)' : 'none',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 group flex-shrink-0"
          aria-label={isAr ? 'X-Fire — الرئيسية' : 'X-Fire — Home'}
        >
          <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
            <span className="text-white font-bold text-xl leading-none font-inter tracking-tighter" aria-hidden="true">XF</span>
          </div>
          <span className="font-inter font-bold text-xl tracking-wide uppercase dark:text-white">X-Fire</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label={isAr ? 'القائمة الرئيسية' : 'Main navigation'}>
          <ul className="flex gap-4 lg:gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-sm font-medium hover:text-accent transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 lg:gap-4 ms-3 lg:ms-4 ps-3 lg:ps-4 border-s border-gray-300 dark:border-gray-700">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-sm font-medium hover:text-accent transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
              aria-label={langToggleLabel}
            >
              <Globe size={18} aria-hidden="true" />
              <span className="font-inter font-medium">{isAr ? 'EN' : 'عربي'}</span>
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              aria-label={theme === 'dark' ? (isAr ? 'تفعيل الوضع المضيء' : 'Switch to light mode') : (isAr ? 'تفعيل الوضع الداكن' : 'Switch to dark mode')}
            >
              {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
            aria-label={theme === 'dark' ? (isAr ? 'تفعيل الوضع المضيء' : 'Switch to light mode') : (isAr ? 'تفعيل الوضع الداكن' : 'Switch to dark mode')}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
            aria-label={isAr ? 'تبديل القائمة' : 'Toggle menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav — full opaque overlay so page content never bleeds through */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          role="navigation"
          aria-label={isAr ? 'القائمة المتنقلة' : 'Mobile navigation'}
          className="md:hidden absolute top-full start-0 w-full border-t border-gray-200 dark:border-gray-800 flex flex-col py-4 px-6 gap-1 shadow-xl"
          style={{
            backgroundColor: theme === 'dark' ? '#1C1C1C' : '#F9F8F6',
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-base font-medium hover:text-accent transition-colors py-3 border-b border-gray-100 dark:border-gray-800 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              toggleLanguage();
              setIsMobileMenuOpen(false);
            }}
            aria-label={langToggleLabel}
            className="flex items-center gap-2 text-base font-medium hover:text-accent py-3 mt-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
          >
            <Globe size={20} aria-hidden="true" />
            <span>{t('nav.switch_language')}</span>
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
