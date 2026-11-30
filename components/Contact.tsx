import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { getAssetPath } from '../utils/paths';
import { useLang } from '../i18n/LanguageContext';

const Contact: React.FC = () => {
  const { t, lang } = useLang();
  return (
    <footer id="contact" className="bg-charcoal text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 mb-20">
          
          {/* Contact Info */}
          <div className="lg:w-1/3">
            <h4 className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-8">
              {t.contact.eyebrow}
            </h4>
            <h2 className="text-4xl font-serif font-bold mb-10">{t.contact.title}</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-white/5 rounded-full text-gold group-hover:bg-gold group-hover:text-white transition-colors">
                  <Phone size={20} />
                </div>
                <div>
                  <h5 className="text-xs uppercase font-bold text-gray-400 mb-1">{t.contact.call}</h5>
                  <p className="text-lg font-serif">+1 (250) 514-7081</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-white/5 rounded-full text-gold group-hover:bg-gold group-hover:text-white transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <h5 className="text-xs uppercase font-bold text-gray-400 mb-1">{t.contact.email}</h5>
                  <p className="text-lg font-serif">info@victoriafinishes.ca</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-white/5 rounded-full text-gold group-hover:bg-gold group-hover:text-white transition-colors">
                  <MapPin size={20} />
                </div>
                <div>
                  <h5 className="text-xs uppercase font-bold text-gray-400 mb-1">{t.contact.visit}</h5>
                  <p className="text-lg font-serif">579 Gorge Road,<br />Victoria, BC</p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4 mt-12">
              <a href="#" className="p-2 border border-white/20 hover:border-gold hover:text-gold transition-colors"><Facebook size={18} /></a>
              <a href="#" className="p-2 border border-white/20 hover:border-gold hover:text-gold transition-colors"><Instagram size={18} /></a>
              <a href="#" className="p-2 border border-white/20 hover:border-gold hover:text-gold transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>

          {/* Map */}
          <div className="lg:w-2/3 h-80 lg:h-auto min-h-[400px] bg-gray-800 relative">
             <iframe 
               src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2647.767963286071!2d-123.385300!3d48.441000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548f738a1a1a1a1a%3A0x1a1a1a1a1a1a1a1a!2s579%20Gorge%20Rd%20E%2C%20Victoria%2C%20BC%20V8T%202W6!5e0!3m2!1s${lang}!2sca!4v1620000000000!5m2!1s${lang}!2sca`} 
               width="100%" 
               height="100%" 
               style={{border:0, filter: 'grayscale(100%) invert(90%)'}} 
               allowFullScreen 
               loading="lazy"
               className="absolute inset-0"
             ></iframe>
             <div className="absolute inset-0 pointer-events-none border border-white/10"></div>
          </div>
        </div>

        {/* Copyright and Canadian Badge */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-300 font-medium tracking-wide">&copy; 2026 {t.contact.rights}</p>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-300 font-medium tracking-wide">
              {t.contact.canadian}
            </span>
            <img
              src={getAssetPath('/assets/canadian-badge.png')}
              alt={t.contact.badgeAlt}
              className="h-12 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;