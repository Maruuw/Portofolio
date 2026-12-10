import { useState, useEffect } from 'react';
import { useLang } from '../../context/LanguageContext';

const Navbar = ({ onOpenWorkPage }) => {
  const { lang, toggleLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { key: 'home', href: '#home', label: 'Home', num: '01' },
    { key: 'intro', href: '#intro', label: 'About', num: '02' },
    { key: 'projects', href: '#projects', label: 'Work', num: '03' },
    { key: 'experience', href: '#experience', label: 'Experience', num: '04' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = ['home', 'intro', 'projects', 'experience', 'contact'];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 150 && rect.bottom >= 150;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href, key) => {
    setMenuOpen(false);
    if (key === 'projects' && onOpenWorkPage) {
      onOpenWorkPage();
      return;
    }
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Bright Orange-Red Accent Line */}
      <div className="h-[3px] bg-[#FF4422] w-full"></div>

      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-[#121212]/90 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-xl'
            : 'bg-gradient-to-b from-black/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Brand Logo: DAMAR* */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-0.5 font-display font-bold text-base sm:text-lg tracking-wider text-white hover:opacity-85 transition-opacity"
          >
            <span>DAMAR</span>
            <span className="text-white text-lg leading-none">✳</span>
          </a>

          {/* Right-aligned Nav Links + Actions */}
          <div className="flex items-center gap-6 lg:gap-10">
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href, link.key);
                  }}
                  className={`text-xs sm:text-sm transition-colors duration-200 flex items-baseline gap-0.5 ${
                    activeSection === link.key
                      ? 'text-white font-semibold'
                      : 'text-white/65 hover:text-white font-normal'
                  }`}
                >
                  <span>{link.label}</span>
                  <sup className="text-[9px] font-mono opacity-70">{link.num}</sup>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              <button
                onClick={toggleLang}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/15 bg-black/30 text-[11px] font-mono text-white/75 hover:text-white transition-colors cursor-pointer"
                title="Switch Language"
              >
                <span className={lang === 'id' ? 'font-bold text-[#FF4422]' : 'text-white/60'}>ID</span>
                <span className="text-white/30">/</span>
                <span className={lang === 'en' ? 'font-bold text-[#FF4422]' : 'text-white/60'}>EN</span>
              </button>

              {/* White Pill CTA Button with Orange-Red Arrow Circle */}
              <button
                onClick={() => handleNavClick('#contact')}
                className="hidden sm:inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-white hover:bg-neutral-100 text-neutral-950 text-xs font-semibold transition-all shadow-lg hover:scale-[1.02] cursor-pointer group"
              >
                <span className="w-7 h-7 rounded-full bg-[#FF4422] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
                <span>{lang === 'en' ? 'Get in touch' : 'Hubungi Saya'}</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 rounded-lg border border-white/15 text-white hover:bg-white/10"
                aria-label="Toggle Menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {menuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#141414]/95 backdrop-blur-xl border-b border-white/10 px-5 pt-3 pb-5 space-y-2 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className={`block px-4 py-2.5 rounded-xl text-sm font-medium ${
                activeSection === link.key ? 'bg-[#FF4422] text-white font-bold' : 'text-white/80 hover:bg-white/10'
              }`}
            >
              {link.label} <span className="text-xs opacity-70">{link.num}</span>
            </a>
          ))}
          <button
            onClick={() => handleNavClick('#contact')}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white text-neutral-950 text-xs font-bold"
          >
            {lang === 'en' ? 'Get in touch' : 'Hubungi Saya'}
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
