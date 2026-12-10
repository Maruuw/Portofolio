import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '../../context/LanguageContext';
import { projects } from '../../data/projects';
import ProjectModal from './ProjectModal';

const featuredShowcaseProjects = [
  {
    id: 'axa-hc-app',
    title: 'AXA~ME',
    year: '2025',
    tags: ['Mobile & Website APPS', 'HRIS'],
    image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('AXA_ME Mobile Experience Showcase.png')}`,
    activeDots: 2,
  },
  {
    id: 'insertlive-redesign',
    title: 'Insertlive',
    year: '2025',
    tags: ['Website Redesign', 'UI/UX Design'],
    image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Insertlive Website Redesign Showcase.png')}`,
    activeDots: 3,
  },
  {
    id: 'ut-security-dashboard',
    title: 'monitoring-security',
    year: '2025',
    tags: ['Fullstack', 'Dashboard'],
    image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('United Tractors Digital Solutions Showcase.png')}`,
    activeDots: 4,
  },
  {
    id: 'aqua-app',
    title: 'aqua-apps',
    year: '2025',
    tags: ['UI/UX Design', 'Mobile App'],
    image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('AQUA Mobile UI_UX Showcase.png')}`,
    activeDots: 4,
  },
];

const clientLogos = [
  {
    id: 'gamelab',
    name: 'GameLab Indonesia',
    src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Game lab.png')}`,
    imgClass: 'h-8 sm:h-10',
  },
  {
    id: 'axa-mandiri',
    name: 'AXA Mandiri',
    src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('axa mandiri.png')}`,
    imgClass: 'h-5 sm:h-6',
  },
  {
    id: 'united-tractors',
    name: 'United Tractors',
    src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('United tractors.png')}`,
    imgClass: 'h-7 sm:h-8',
  },
  {
    id: 'transtv',
    name: 'Trans TV',
    src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Transtv.png')}`,
    imgClass: 'h-4 sm:h-5',
  },
];

const Projects = ({ onOpenWorkPage }) => {
  const { lang } = useLang();
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  const getFullProjectData = (showcaseId) => {
    return projects.find((p) => p.id === showcaseId) || projects[0];
  };

  const featuredIds = new Set(featuredShowcaseProjects.map((p) => p.id));
  const extraProjects = projects.filter((p) => !featuredIds.has(p.id));
  const filteredExtraProjects =
    activeFilter === 'all'
      ? extraProjects
      : extraProjects.filter((p) => p.category === activeFilter);

  const sliderLogos = [...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos];

  const handleToggleAll = () => {
    if (onOpenWorkPage) {
      onOpenWorkPage();
      return;
    }
    const next = !showAll;
    setShowAll(next);
    if (next) {
      setTimeout(() => {
        const el = document.getElementById('all-projects-archive');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-24 bg-white text-neutral-900 relative overflow-hidden">
      {/* Subtle Organic Background Curves */}
      <div className="absolute -left-24 top-1/3 w-[360px] h-[480px] rounded-[80px] bg-neutral-100/75 rotate-12 pointer-events-none -z-0" />
      <div className="absolute -right-24 top-20 w-[360px] h-[440px] rounded-[80px] bg-neutral-100/70 -rotate-12 pointer-events-none -z-0" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-12 sm:space-y-14">
        {/* Top Metadata Strip (Matching Reference Screenshot) */}
        <div className="flex items-center justify-between text-[11px] sm:text-xs text-neutral-600 font-medium">
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-[2px] bg-[#FF4422] inline-block" />
            <span>{lang === 'en' ? 'Featured Works' : 'Karya Pilihan'}</span>
          </div>
          <span className="font-mono text-neutral-400">(©® — 03)</span>
          <span className="font-mono text-neutral-700">©2025</span>
        </div>

        {/* Centered Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5">
          {/* Soft Blush Badge: Portfolio */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF0EE] text-[#FF4422] text-[11px] font-semibold">
            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
            </svg>
            <span>Portfolio</span>
          </div>

          {/* Giant Title: Featured Portfolio® */}
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-bold text-neutral-950 tracking-[-0.03em] leading-none">
            Featured Portfolio
            <sup className="text-xl sm:text-3xl text-neutral-900 font-semibold ml-0.5 align-super">®</sup>
          </h2>

          {/* Subtitle */}
          <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
            {lang === 'en'
              ? 'Explore a collection of end-to-end product designs crafted to solve real user and business problems. Each project reflects my process from research to high-fidelity execution.'
              : 'Jelajahi koleksi desain produk end-to-end yang dirancang untuk memecahkan masalah pengguna dan bisnis nyata. Setiap proyek mencerminkan proses riset hingga eksekusi high-fidelity.'}
          </p>

          {/* View Portfolio / View All Pill Button */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleToggleAll}
              className="inline-flex items-center gap-3 pl-1.5 pr-5 py-1.5 rounded-full bg-[#F2F2F2] hover:bg-[#E7E7E7] text-neutral-900 font-semibold text-xs transition-all cursor-pointer group"
            >
              <span className="w-7 h-7 rounded-full bg-[#FF4422] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </span>
              <span>
                {showAll
                  ? lang === 'en'
                    ? 'Show featured (4)'
                    : 'Tampilkan pilihan (4)'
                  : lang === 'en'
                  ? 'View all portfolio'
                  : 'Lihat semua portofolio'}
              </span>
            </button>
          </div>

          {/* Clients Sub-strip with Continuous Animation Slider */}
          <div className="pt-5 space-y-3">
            <p className="text-[11px] font-medium text-neutral-400">
              {lang === 'en' ? "Clients I've worked with" : 'Klien yang pernah bekerja sama'}
            </p>
            <div className="relative max-w-lg mx-auto overflow-hidden py-1">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent z-10" />
              <div className="flex w-max items-center gap-10 animate-logo-marquee">
                {sliderLogos.map((logo, idx) => (
                  <div key={`${logo.id}-${idx}`} className="shrink-0 flex items-center justify-center">
                    <img
                      src={logo.src}
                      alt={logo.name}
                      loading="lazy"
                      className={`${logo.imgClass} w-auto object-contain opacity-85 hover:opacity-100 transition-opacity`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2x2 Featured Showcase Cards Grid (4 Thumbnails) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 pt-2">
          {featuredShowcaseProjects.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedProject(getFullProjectData(item.id))}
              className="rounded-2xl overflow-hidden bg-[#F7F7F7] border border-neutral-200/80 shadow-xs hover:shadow-xl cursor-pointer group flex flex-col justify-between transition-shadow duration-300"
            >
              {/* Thumbnail Image */}
              <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              {/* Card Footer Bar (4 Dots + Title/Year + Pill Tags) */}
              <div className="px-5 py-4 bg-[#F7F7F7] flex flex-wrap items-center justify-between gap-3">
                {/* Left: 4 Dots + Title & Year */}
                <div className="flex items-start gap-3">
                  <div className="flex items-center gap-1 pt-1.5">
                    {[0, 1, 2, 3].map((dotIdx) => (
                      <span
                        key={dotIdx}
                        className={`w-1.5 h-1.5 rounded-full ${
                          dotIdx < item.activeDots ? 'bg-[#FF4422]' : 'bg-neutral-300'
                        }`}
                      />
                    ))}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-neutral-900 text-sm sm:text-[15px] leading-tight group-hover:text-[#FF4422] transition-colors">
                      {item.title}
                    </h3>
                    <span className="text-[11px] font-mono text-neutral-500">{item.year}</span>
                  </div>
                </div>

                {/* Right: Category Pill Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag, idx) => (
                    <span
                      key={idx}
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

        {/* Expanded Archive Grid (Revealed via "View all portfolio" Button) */}
        <AnimatePresence>
          {showAll && (
            <motion.div
              id="all-projects-archive"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35 }}
              className="pt-10 border-t border-neutral-200 space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-2xl text-neutral-950">
                    {lang === 'en' ? 'More Projects & Explorations' : 'Proyek & Eksplorasi Lainnya'}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1">
                    {lang === 'en'
                      ? 'Additional web, full-stack, and data science works from my portfolio.'
                      : 'Karya tambahan web, full-stack, dan data science dari portofolio saya.'}
                  </p>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'all', label: lang === 'en' ? 'All' : 'Semua' },
                    { key: 'uiux', label: 'UI/UX' },
                    { key: 'frontend', label: 'Frontend' },
                    { key: 'fullstack', label: 'Full Stack' },
                  ].map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setActiveFilter(f.key)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        activeFilter === f.key
                          ? 'bg-neutral-950 text-white'
                          : 'bg-[#F2F2F2] text-neutral-600 hover:bg-[#E7E7E7]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredExtraProjects.map((proj) => (
                  <div
                    key={proj.id}
                    onClick={() => setSelectedProject(proj)}
                    className="rounded-2xl overflow-hidden bg-[#F7F7F7] border border-neutral-200/80 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between p-5 space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
                        <span>{proj.company}</span>
                        <span>{proj.period}</span>
                      </div>
                      <h4 className="font-display font-bold text-neutral-950 text-base group-hover:text-[#FF4422] transition-colors">
                        {proj.title}
                      </h4>
                      <p className="text-xs text-neutral-600 leading-relaxed line-clamp-3">
                        {proj.description[lang]}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-200/60">
                      {proj.tags.slice(0, 3).map((tag, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 rounded-full bg-white text-neutral-600 text-[11px] border border-neutral-200/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Case Study Deep-Dive Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={(nextId) => setSelectedProject(getFullProjectData(nextId))}
        />
      )}
    </section>
  );
};

export default Projects;
