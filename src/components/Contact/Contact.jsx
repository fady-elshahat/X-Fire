import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, Send, Facebook, MessageCircle } from 'lucide-react';

const Contact = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: ''
  });

  // Submission feedback state for aria-live region
  const [submitStatus, setSubmitStatus] = useState(null); // null | 'success' | 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      const whatsappNumber = t('contact.info_phone').replace(/\D/g, '');
      
      const text = `*New Consultation Request / طلب استشارة جديد*

*Name:* ${formData.name}
*Company:* ${formData.company || '-'}
*Email:* ${formData.email}
*Phone:* ${formData.phone}

*Message:*
${formData.message}`;

      const encodedMessage = encodeURIComponent(text);
      window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
      setSubmitStatus('success');
    } catch {
      setSubmitStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-surface-lightHover dark:bg-surface-darkHover border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <div className="flex items-center gap-3 mb-4" aria-hidden="true">
              <span className="w-8 h-[2px] bg-accent"></span>
              <span className="uppercase tracking-wider text-sm font-semibold text-accent">{t('nav.contact')}</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-text-light dark:text-text-dark leading-tight">
              {t('contact.title')}
            </h2>
            
            <p className="text-lg text-text-lightMuted dark:text-text-darkMuted mb-12 max-w-lg leading-relaxed">
              {t('contact.subtitle')}
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-accent flex-shrink-0" aria-hidden="true">
                  <Mail size={20} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-text-lightMuted dark:text-gray-400 uppercase tracking-wider mb-1">
                    {t('contact.email')}
                  </h4>
                  <a href={`mailto:${t('contact.info_email')}`} className="text-lg font-medium text-text-light dark:text-text-dark hover:text-accent transition-colors font-inter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm">
                    {t('contact.info_email')}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-accent flex-shrink-0" aria-hidden="true">
                  <Phone size={20} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-text-lightMuted dark:text-gray-400 uppercase tracking-wider mb-1">
                    {t('contact.phone')}
                  </h4>
                  <a href={`tel:${t('contact.info_phone').replace(/\s/g, '')}`} className="text-lg font-medium text-text-light dark:text-text-dark hover:text-accent transition-colors font-inter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm" dir="ltr">
                    {t('contact.info_phone')}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-accent flex-shrink-0" aria-hidden="true">
                  <Facebook size={20} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-text-lightMuted dark:text-gray-400 uppercase tracking-wider mb-1">
                    {t('contact.facebook')}
                  </h4>
                  <a href="https://www.facebook.com/share/1C2V8hvpfy/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-text-light dark:text-text-dark hover:text-accent transition-colors font-inter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm" dir="ltr">
                    X-Fire
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-accent flex-shrink-0" aria-hidden="true">
                  <MessageCircle size={20} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-text-lightMuted dark:text-gray-400 uppercase tracking-wider mb-1">
                    {t('contact.whatsapp')}
                  </h4>
                  <a href="https://wa.me/201271385835" target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-text-light dark:text-text-dark hover:text-accent transition-colors font-inter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm" dir="ltr">
                    {t('contact.info_phone')}
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Form */}
          <div className="bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 md:p-10 shadow-lg">
            <form
              className="space-y-6"
              onSubmit={handleSubmit}
              noValidate
              aria-label={t('contact.title')}
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-text-light dark:text-text-dark">
                    {t('contact.name')} <span className="text-accent" aria-hidden="true">*</span>
                  </label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    required
                    aria-required="true"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-surface-lightHover dark:bg-surface-darkHover border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-medium text-text-light dark:text-text-dark">
                    {t('contact.company')}
                  </label>
                  <input 
                    type="text" 
                    id="company"
                    name="company"
                    autoComplete="organization"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-surface-lightHover dark:bg-surface-darkHover border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                  />
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-text-light dark:text-text-dark">
                    {t('contact.email')}
                  </label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-surface-lightHover dark:bg-surface-darkHover border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all text-left"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-text-light dark:text-text-dark">
                    {t('contact.phone')} <span className="text-accent" aria-hidden="true">*</span>
                  </label>
                  <input 
                    type="tel" 
                    id="phone"
                    name="phone"
                    required
                    aria-required="true"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-surface-lightHover dark:bg-surface-darkHover border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all text-left"
                    dir="ltr"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-text-light dark:text-text-dark">
                  {t('contact.message')} <span className="text-accent" aria-hidden="true">*</span>
                </label>
                <textarea 
                  id="message"
                  name="message"
                  rows="4"
                  required
                  aria-required="true"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-surface-lightHover dark:bg-surface-darkHover border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none"
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full bg-accent text-white font-medium px-6 py-4 rounded-lg hover:bg-accent-hover transition-colors flex items-center justify-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <span>{t('contact.submit')}</span>
                <Send size={18} aria-hidden="true" className="transform rtl:-scale-x-100 group-hover:-translate-y-1 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
              </button>

              {/* aria-live region — announces submission result to screen readers */}
              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="min-h-[1.5rem]"
              >
                {submitStatus === 'success' && (
                  <p className="text-sm text-green-600 dark:text-green-400 text-center font-medium">
                    {t('contact.submit_success')}
                  </p>
                )}
                {submitStatus === 'error' && (
                  <p className="text-sm text-red-600 dark:text-red-400 text-center font-medium">
                    {t('contact.submit_error')}
                  </p>
                )}
              </div>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
