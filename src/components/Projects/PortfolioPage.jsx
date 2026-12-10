import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../../context/LanguageContext';
import { projects } from '../../data/projects';
import ProjectModal from './ProjectModal';
import Footer from '../Footer/Footer';

const PortfolioPage = ({ onClose, onNavigateSection }) => {
  const { lang } = useLang();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !selectedProject) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, selectedProject]);

  const scrollToGrid = () => {
    const el = document.getElementById('portfolio-work-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpSection = (sectionId) => {
    onClose();
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    } else {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const getFullProjectData = (projectId) => {
    return projects.find((p) => p.id === projectId) || projects[0];
  };

  return (
    <div className="fixed inset-0 z-[90] bg-white overflow-y-auto selection:bg-[#FF4422] selection:text-white">
      {/* 1. FULL-BLEED PURE BLACK WORK HERO (Matching Viper Reference) */}
      <section className="relative min-h-[88vh] lg:min-h-screen w-full bg-black text-white overflow-hidden flex flex-col justify-between">
        {/* Generated Custom Dark Studio 3D Visual */}
        <div className="absolute inset-0 z-0 flex items-center justify-center">
          <img
            src={`${import.meta.env.BASE_URL}images/portfolio_hero_visual.jpg`}
            alt="Damar Pratama Portfolio Showcase Visual"
            className="w-full h-full object-cover object-center select-none pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/45 pointer-events-none" />
        </div>

        {/* Top Accent Line + Transparent Viper Navbar */}
        <header className="relative z-30 w-full">
          <div className="h-[3px] bg-[#FF4422] w-full" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex items-center justify-between gap-4">
            {/* Brand Logo: DAMAR* */}
            <button
              type="button"
              onClick={() => handleJumpSection('home')}
              className="flex items-center gap-0.5 font-display font-bold text-base sm:text-lg tracking-wider text-white hover:opacity-85 transition-opacity cursor-pointer"
            >
              <span>DAMAR</span>
              <span className="text-white text-lg leading-none">✳</span>
            </button>

            {/* Right-aligned Nav Links + Get in touch + Close */}
            <div className="flex items-center gap-6 lg:gap-10">
              <nav className="hidden md:flex items-center gap-6 lg:gap-8">
                <button
                  type="button"
                  onClick={() => handleJumpSection('home')}
                  className="text-xs sm:text-sm text-white/70 hover:text-white transition-colors flex items-baseline gap-0.5 cursor-pointer"
                >
                  <span>Home</span>
                  <sup className="text-[9px] font-mono opacity-75">01</sup>
                </button>
                <button
                  type="button"
                  onClick={() => handleJumpSection('intro')}
                  className="text-xs sm:text-sm text-white/70 hover:text-white transition-colors flex items-baseline gap-0.5 cursor-pointer"
                >
                  <span>About</span>
                  <sup className="text-[9px] font-mono opacity-75">02</sup>
                </button>
                <span className="text-xs sm:text-sm text-white font-semibold flex items-baseline gap-0.5">
                  <span>Work</span>
                  <sup className="text-[9px] font-mono opacity-80">03</sup>
                </span>
                <button
                  type="button"
                  onClick={() => handleJumpSection('experience')}
                  className="text-xs sm:text-sm text-white/70 hover:text-white transition-colors flex items-baseline gap-0.5 cursor-pointer"
                >
                  <span>Experience</span>
                  <sup className="text-[9px] font-mono opacity-75">04</sup>
                </button>
              </nav>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleJumpSection('contact')}
                  className="hidden sm:inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-white hover:bg-neutral-100 text-neutral-950 text-xs font-semibold transition-all shadow-lg cursor-pointer group"
                >
                  <span className="w-7 h-7 rounded-full bg-[#FF4422] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                  <span>{lang === 'en' ? 'Get in touch' : 'Hubungi Saya'}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer"
                  title="Close Portfolio Page (Esc)"
                  aria-label="Close Portfolio Page"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Bottom Overlay: Left ©2025 + Portfolio* | Right Editorial Bio + ↓ Arrow */}
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-8 sm:pb-12 pt-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          {/* Bottom-Left Giant Title */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="select-none"
          >
            <div className="font-display font-bold text-sm sm:text-base text-white tracking-tight mb-1.5">
              ©2025
            </div>
            <h1 className="font-display font-bold text-6xl sm:text-8xl lg:text-[112px] tracking-[-0.04em] leading-[0.88] text-white flex items-start">
              <span>Portfolio</span>
              <span className="text-[#FF4422] ml-1 leading-[0.82]">*</span>
            </h1>
          </motion.div>

          {/* Bottom-Right Caption & Down Arrow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex items-end justify-between md:justify-end gap-8 lg:gap-12"
          >
            <p className="text-white/65 text-xs sm:text-[13px] leading-relaxed max-w-[290px] sm:max-w-[320px] indent-8">
              {lang === 'en'
                ? 'From enterprise HRIS apps and full-stack dashboards to clean mobile prototypes, each project reflects my craft in design, code, and QA.'
                : 'Dari aplikasi HRIS enterprise dan dasbor full-stack hingga prototipe mobile yang bersih, setiap proyek mencerminkan dedikasi saya pada desain, kode, dan QA.'}
            </p>

            <button
              type="button"
              onClick={scrollToGrid}
              aria-label="Scroll to all works"
              className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-all cursor-pointer shrink-0"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m0 0-5-5m5 5 5-5" />
              </svg>
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. ALL WORKS FILTERABLE GRID */}
      <section id="portfolio-work-grid" className="py-16 sm:py-24 bg-white text-neutral-900">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
          {/* Top Metadata Strip + Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100 pb-6">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700">
              <span className="w-2 h-2 rounded-[2px] bg-[#FF4422] inline-block" />
              <span>{lang === 'en' ? 'All Selected Works' : 'Semua Karya Terpilih'}</span>
              <span className="font-mono text-neutral-400 ml-1">({filteredProjects.length})</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: lang === 'en' ? 'All' : 'Semua' },
                { key: 'uiux', label: 'UI/UX' },
                { key: 'frontend', label: 'Frontend' },
                { key: 'fullstack', label: 'Full Stack' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    activeFilter === tab.key
                      ? 'bg-[#141414] text-white'
                      : 'bg-[#F4F4F4] text-neutral-600 hover:bg-[#E7E7E7]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2-Column Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            {filteredProjects.map((proj, idx) => (
              <motion.div
                key={proj.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelectedProject(proj)}
                className="rounded-2xl overflow-hidden bg-[#F7F7F7] border border-neutral-200/80 shadow-xs hover:shadow-xl cursor-pointer group flex flex-col justify-between transition-shadow duration-300"
              >
                {proj.image ? (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/10] w-full bg-[#141414] text-white p-7 flex flex-col justify-between relative overflow-hidden">
                    <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
                      <span>{proj.company}</span>
                      <span className="text-[#FF4422]">0{idx + 1}</span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-2xl text-white tracking-tight leading-tight">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-white/65 line-clamp-2 leading-relaxed">
                        {proj.description[lang]}
                      </p>
                    </div>
                  </div>
                )}

                <div className="px-5 py-4 bg-[#F7F7F7] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center gap-1 pt-1.5">
                      {[0, 1, 2, 3].map((dotIdx) => (
                        <span
                          key={dotIdx}
                          className={`w-1.5 h-1.5 rounded-full ${
                            dotIdx < (proj.featured ? 4 : 2) ? 'bg-[#FF4422]' : 'bg-neutral-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-neutral-900 text-sm sm:text-[15px] leading-tight group-hover:text-[#FF4422] transition-colors">
                        {proj.title}
                      </h3>
                      <span className="text-[11px] font-mono text-neutral-500">{proj.period}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(proj.tags || []).slice(0, 2).map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-white text-neutral-600 text-[11px] font-medium border border-neutral-200/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {/* Nested Case Study Detail View */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={(nextId) => setSelectedProject(getFullProjectData(nextId))}
        />
      )}
    </div>
  );
};

export default PortfolioPage;
