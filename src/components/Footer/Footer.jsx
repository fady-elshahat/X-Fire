import React from 'react';
import { useTranslation } from 'react-i18next';
import { Linkedin, MessageCircle } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-surface-dark text-white border-t border-gray-800">
      <div className="container mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center">
              <span className="text-white font-bold text-xl leading-none font-inter tracking-tighter">XF</span>
            </div>
            <div>
              <span className="font-inter font-bold text-xl tracking-wide uppercase block">X-Fire</span>
              <span className="text-xs text-gray-400">{t('footer.desc')}</span>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="text-gray-400 text-sm font-medium">
              {t('footer.rights')}
            </div>
            
            {/* Small Discreet Developer Credit */}
            <div className="flex items-center gap-2 text-[11px] text-gray-600 font-inter">
              <span>{t('footer.developed_by')}</span>
              <a 
                href="https://www.linkedin.com/in/fady-elshahat-88052420b/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors font-medium"
              >
                Fady Elshahat
              </a>
              <span className="opacity-30">|</span>
              <div className="flex items-center gap-2">
                <a 
                  href="https://www.linkedin.com/in/fady-elshahat-88052420b/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={13} />
                </a>
                <a 
                  href="https://wa.me/201272115242" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
