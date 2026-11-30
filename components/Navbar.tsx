import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, ChevronDown, ArrowRight } from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '../constants';
import { getAssetPath } from '../utils/paths';
import { scrollToSection } from '../utils/scrollToSection';
import { useLang, Lang } from '../i18n/LanguageContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { t, lang, localePath, switchLang, isHome } = useLang();

  // Check if we're on home page (English or French) or not
  const isHomePage = isHome;

  // French labels are longer: the full desktop menu only fits from 1280px (xl),
  // so French uses the mobile (hamburger) menu below that. English switches at 1024px (lg).
  const desktopMenu = lang === 'fr' ? 'xl:flex' : 'lg:flex';
  const mobileOnly = lang === 'fr' ? 'xl:hidden' : 'lg:hidden';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setActiveDropdown(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleNavClick = (href: string | undefined, e: React.MouseEvent) => {
    e.preventDefault();

    if (!href) return;

    // If it's a hash link (section on home page)
    if (href.startsWith('#')) {
      // If we're not on home page, navigate to home first
      if (!isHomePage) {
        navigate(localePath(`/${href}`));
      } else {
        // Already on home, just scroll
        scrollToSection(href);
      }
    } else {
      // It's a route link (like /products/vinyl-wrap); /fr is added on French pages
      navigate(localePath(href));
    }

    setIsOpen(false);
  };

  const handleLangClick = (target: Lang, e: React.MouseEvent) => {
    e.stopPropagation();
    switchLang(target);
    setIsOpen(false);
  };

  // EN | FR switch; the active language is highlighted in gold
  const renderLangSwitch = (inactiveClass: string, sizeClass: string) => (
    <div className={`flex items-center gap-1.5 font-bold uppercase tracking-widest ${sizeClass}`}>
      <Globe size={14} className="text-gold" />
      {(['en', 'fr'] as Lang[]).map((code, i) => (
        <React.Fragment key={code}>
          {i > 0 && <span className={inactiveClass} aria-hidden="true">|</span>}
          <button
            type="button"
            onClick={(e) => handleLangClick(code, e)}
            aria-pressed={lang === code}
            lang={code === 'fr' ? 'fr-CA' : 'en'}
            title={code === 'fr' ? t.nav.switchToFrench : t.nav.switchToEnglish}
            className={`transition-colors ${lang === code ? 'text-gold' : `${inactiveClass} hover:text-gold`}`}
          >
            {code.toUpperCase()}
          </button>
        </React.Fragment>
      ))}
    </div>
  );

  // Handle dropdown toggle
  const handleDropdownToggle = (label: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  return (
    <nav
      className={`fixed w-full z-[9998] transition-all duration-300 ${
        scrolled || !isHomePage ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to={localePath("/")} className="flex items-center shrink-0">
          <img src={getAssetPath('/assets/logo3.png')} alt={t.nav.logoAlt} className="h-14 w-auto" />
        </Link>

        {/* Desktop Menu */}
        <div className={`hidden ${desktopMenu} items-center space-x-4 2xl:space-x-8`}>
          {NAV_ITEMS.map((item) => (
            <div
              key={item.key}
              className="relative"
              onMouseEnter={() => item.dropdown && setActiveDropdown(item.key)}
              onMouseLeave={() => item.dropdown && setActiveDropdown(null)}
            >
              {item.dropdown ? (
                // Dropdown Menu Item
                <>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      // On click, scroll to products section
                      handleNavClick('#products', e);
                    }}
                    className={`flex items-center gap-1 whitespace-nowrap text-[13px] 2xl:text-sm font-medium uppercase tracking-wide 2xl:tracking-wider hover:text-gold transition-colors ${
                      scrolled || !isHomePage ? 'text-charcoal' : 'text-white'
                    }`}
                  >
                    {t.nav[item.key]}
                    <ChevronDown size={14} />
                  </button>

                  {/* Dropdown Panel */}
                  <AnimatePresence>
                    {activeDropdown === item.key && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[680px] bg-white shadow-2xl rounded-xl overflow-hidden z-[9999]"
                      >
                        <div className="p-2 grid grid-cols-2 gap-1">
                          {item.dropdown.map((dropdownItem, idx) => (
                            <motion.button
                              key={dropdownItem.key}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05, duration: 0.2 }}
                              onClick={(e) => dropdownItem.enabled && handleNavClick(dropdownItem.href, e)}
                              disabled={!dropdownItem.enabled}
                              className={`group flex items-center justify-between w-full px-5 py-3.5 text-sm rounded-lg transition-all duration-200 ${
                                dropdownItem.enabled
                                  ? 'text-charcoal hover:bg-gold hover:text-white hover:shadow-md cursor-pointer'
                                  : 'text-gray-400 cursor-not-allowed bg-gray-50/50'
                              }`}
                            >
                              <div className="flex flex-col items-start">
                                <span className="font-medium">{t.nav.productLinks[dropdownItem.key]}</span>
                                {!dropdownItem.enabled && (
                                  <span className="text-xs mt-0.5 opacity-60">{t.common.comingSoon}</span>
                                )}
                              </div>
                              {dropdownItem.enabled && (
                                <ArrowRight
                                  size={16}
                                  className="opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                                />
                              )}
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                // Regular Menu Item
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(item.href, e)}
                  className={`whitespace-nowrap text-[13px] 2xl:text-sm font-medium uppercase tracking-wide 2xl:tracking-wider hover:text-gold transition-colors ${
                    scrolled || !isHomePage ? 'text-charcoal' : 'text-white'
                  }`}
                >
                  {t.nav[item.key]}
                </a>
              )}
            </div>
          ))}

          {renderLangSwitch(scrolled || !isHomePage ? 'text-charcoal/50' : 'text-white/70', 'text-xs')}

          <a
            href="#showroom"
            onClick={(e) => handleNavClick('#showroom', e)}
            className="whitespace-nowrap bg-gold text-white px-4 xl:px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors duration-300"
          >
            <span className="xl:hidden">{t.nav.book}</span>
            <span className="hidden xl:inline">{t.nav.bookAppointment}</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className={`${mobileOnly} flex items-center gap-4`}>
          <a
            href="#showroom"
            onClick={(e) => handleNavClick('#showroom', e)}
            className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest border ${scrolled || !isHomePage ? 'border-gold text-gold' : 'border-white text-white'}`}
          >
            {t.nav.book}
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={scrolled || !isHomePage ? 'text-charcoal' : 'text-white'}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={`${mobileOnly} absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-8 px-6 flex flex-col gap-6 z-[9998]`}>
          {NAV_ITEMS.map((item) => (
            <div key={item.key}>
              {item.dropdown ? (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveDropdown(activeDropdown === item.key ? null : item.key);
                    }}
                    className="flex items-center justify-between w-full text-charcoal text-lg font-serif font-medium uppercase tracking-widest hover:text-gold"
                  >
                    {t.nav[item.key]}
                    <ChevronDown
                      size={18}
                      className={`transition-transform ${activeDropdown === item.key ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {activeDropdown === item.key && (
                    <div className="mt-4 ml-4 space-y-3">
                      {item.dropdown.map((dropdownItem) => (
                        <button
                          key={dropdownItem.key}
                          onClick={(e) => dropdownItem.enabled && handleNavClick(dropdownItem.href, e)}
                          disabled={!dropdownItem.enabled}
                          className={`block text-left text-sm ${
                            dropdownItem.enabled
                              ? 'text-gray-700 hover:text-gold'
                              : 'text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          {t.nav.productLinks[dropdownItem.key]}
                          {!dropdownItem.enabled && <span className="text-xs ml-2">({t.common.comingSoon})</span>}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(item.href, e)}
                  className="text-charcoal text-lg font-serif font-medium uppercase tracking-widest hover:text-gold"
                >
                  {t.nav[item.key]}
                </a>
              )}
            </div>
          ))}
          <div className="pt-4 border-t border-gray-100">
            {renderLangSwitch('text-gray-400', 'text-sm')}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;