import { useEffect, useState, useRef } from 'react';
import { useLang } from '../../context/LanguageContext';
import { getCaseStudyContent } from '../../data/caseStudies';
import Footer from '../Footer/Footer';

const InteractiveCanvasViewer = ({ src, alt, lang }) => {
  const [scale, setScale] = useState(1.25);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  const MIN_SCALE = 0.6;
  const MAX_SCALE = 4;

  const clampScale = (next) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number(next.toFixed(2))));

  const handleZoomIn = () => setScale((s) => clampScale(s + 0.35));
  const handleZoomOut = () => setScale((s) => clampScale(s - 0.35));
  const handleReset = () => {
    setScale(1.25);
    setPosition({ x: 0, y: 0 });
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleWheel = (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    setScale((s) => clampScale(s + delta));
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      className={`relative w-full aspect-[16/9] max-h-[680px] rounded-2xl overflow-hidden bg-[#18181B] border border-neutral-200/80 shadow-lg select-none touch-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Subtle Figma-style dot grid background */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#71717A 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Interactive Pannable & Zoomable Image */}
      <div className="w-full h-full flex items-center justify-center overflow-hidden">
        <img
          src={src}
          alt={alt}
          draggable={false}
          style={{
            transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${scale})`,
            transition: isDragging ? 'none' : 'transform 150ms ease-out',
          }}
          className="max-w-full max-h-full object-contain pointer-events-none select-none will-change-transform"
        />
      </div>

      {/* Top-Left Hint Badge */}
      <div className="absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141414]/85 backdrop-blur-md border border-white/15 text-white/90 text-[11px] font-medium pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4422]" />
        <span>
          {lang === 'en'
            ? 'Drag to pan · Use + / − to zoom'
            : 'Geser untuk pan · Gunakan + / − untuk zoom'}
        </span>
      </div>

      {/* Bottom-Right Google Maps / Figma Zoom Controls */}
      <div className="absolute bottom-3.5 right-3.5 z-10 flex items-center gap-1 p-1 rounded-full bg-[#141414]/90 backdrop-blur-md border border-white/15 shadow-xl text-white">
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="Zoom out"
          className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
        >
          −
        </button>
        <span className="px-2 text-[11px] font-mono text-white/80 min-w-[46px] text-center">
          {Math.round(scale * 100)}%
        </span>
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="Zoom in"
          className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
        >
          +
        </button>
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset view"
          className="px-3 h-8 rounded-full bg-white/10 hover:bg-[#FF4422] text-[11px] font-medium transition-colors cursor-pointer ml-0.5"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

const moreWorksCatalog = [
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

const CaseStudyView = ({ project, onClose, onSelectProject }) => {
  const { lang } = useLang();
  const modalContainerRef = useRef(null);

  useEffect(() => {
    if (modalContainerRef.current) {
      modalContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [project?.id]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const content = getCaseStudyContent(project, lang);
  const {
    title,
    year,
    heroImage,
    heroTags,
    heroDescription,
    knowMoreTitle,
    knowMoreSubtitle,
    knowMoreParagraph,
    banner1Image,
    problemTitle,
    problemParagraph,
    comparisonImages,
    highlightsGrid,
    solutionTitle,
    solutionParagraph,
    banner2Image,
    conceptTitle,
    conceptParagraph,
    canvasImage,
  } = content;

  const previewHref =
    project.demo && project.demo !== '#'
      ? project.demo
      : project.github && project.github !== '#'
      ? project.github
      : null;

  const scrollToDetails = () => {
    const el = document.getElementById('case-study-details');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      ref={modalContainerRef}
      className="fixed inset-0 z-[100] bg-white overflow-y-auto selection:bg-[#FF4422] selection:text-white"
    >
      {/* 1 & 2. FULL-BLEED CASE STUDY HERO WITH OVERLAID VIPER NAVBAR */}
      <section className="relative min-h-[88vh] lg:min-h-screen w-full bg-[#0f172a] text-white overflow-hidden flex flex-col justify-between">
        {/* Full-Bleed Showcase Image Backdrop */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt={title}
            className="w-full h-full object-cover object-center select-none pointer-events-none"
          />
          {/* Gradient Scrim for Crisp Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent pointer-events-none" />
        </div>

        {/* Top Accent Line + Transparent Overlay Navbar */}
        <header className="relative z-30 w-full">
          <div className="h-[3px] bg-[#FF4422] w-full" />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex items-center justify-between gap-4">
            {/* Brand Logo: DAMAR* */}
            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-0.5 font-display font-bold text-base sm:text-lg tracking-wider text-white hover:opacity-85 transition-opacity cursor-pointer"
            >
              <span>DAMAR</span>
              <span className="text-white text-lg leading-none">✳</span>
            </button>

            {/* Right-aligned Nav Links + CTA + Close */}
            <div className="flex items-center gap-6 lg:gap-10">
              <nav className="hidden md:flex items-center gap-6 lg:gap-8">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs sm:text-sm text-white/75 hover:text-white transition-colors flex items-baseline gap-0.5 cursor-pointer"
                >
                  <span>Home</span>
                  <sup className="text-[9px] font-mono opacity-75">01</sup>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs sm:text-sm text-white/75 hover:text-white transition-colors flex items-baseline gap-0.5 cursor-pointer"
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
                  onClick={onClose}
                  className="text-xs sm:text-sm text-white/75 hover:text-white transition-colors flex items-baseline gap-0.5 cursor-pointer"
                >
                  <span>Experience</span>
                  <sup className="text-[9px] font-mono opacity-75">04</sup>
                </button>
              </nav>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setTimeout(() => {
                      const el = document.getElementById('contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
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
                  className="w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 border border-white/15 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer"
                  title="Close Case Study (Esc)"
                  aria-label="Close Case Study"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Bottom Overlay: Left Details + Right Scroll-Down Arrow */}
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-8 sm:pb-12 pt-24 flex items-end justify-between gap-6">
          {/* Bottom-Left Content */}
          <div className="max-w-lg space-y-5">
            {/* Translucent Rose Year Badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FF4422]/20 border border-[#FF4422]/35 text-[#FF9B87] text-xs font-mono font-semibold backdrop-blur-sm">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              <span>{year}</span>
            </div>

            {/* Giant Bold White Title */}
            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-[72px] text-white tracking-[-0.03em] leading-[0.95]">
              {title}
            </h1>

            {/* Subtle Horizontal Divider */}
            <div className="h-px w-full bg-white/15" />

            {/* Hero Description */}
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-md">
              {heroDescription}
            </p>

            {/* Bottom Action Pills Row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {previewHref ? (
                <a
                  href={previewHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-white hover:bg-neutral-100 text-neutral-950 font-semibold text-xs shadow-lg transition-all group"
                >
                  <span className="w-7 h-7 rounded-full bg-[#FF4422] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                  <span>Preview Site</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={scrollToDetails}
                  className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-white hover:bg-neutral-100 text-neutral-950 font-semibold text-xs shadow-lg transition-all cursor-pointer group"
                >
                  <span className="w-7 h-7 rounded-full bg-[#FF4422] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                  <span>Preview Site</span>
                </button>
              )}

              {heroTags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 rounded-full bg-[#161616]/80 backdrop-blur-md border border-white/15 text-white/90 text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom-Right Down Arrow */}
          <button
            type="button"
            onClick={scrollToDetails}
            aria-label="Scroll to case study details"
            className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-all cursor-pointer shrink-0"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m0 0-5-5m5 5 5-5" />
            </svg>
          </button>
        </div>
      </section>

      {/* 3. SECTION 2: KNOW MORE */}
      <section
        id="case-study-details"
        className="pt-10 pb-14 sm:pt-14 sm:pb-20 bg-white text-neutral-900 relative overflow-hidden"
      >
        {/* Subtle Organic Background Curve */}
        <div className="absolute -left-24 top-28 w-[360px] h-[480px] rounded-[80px] bg-neutral-100/75 rotate-12 pointer-events-none -z-0" />

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-10 sm:space-y-14">
          {/* Top Bar: Centered + Crosshair & Right Download CV Button */}
          <div className="relative flex items-center justify-end min-h-[36px]">
            <span className="absolute left-1/2 -translate-x-1/2 text-neutral-400 text-xs font-mono select-none">
              +
            </span>
            <a
              href={`${import.meta.env.BASE_URL}CV_Damar_Pratama_Ristadias_Hariyanto.pdf`}
              download="CV_Damar_Pratama_Ristadias_Hariyanto.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#141414] hover:bg-neutral-800 text-white text-xs font-medium shadow-md transition-colors"
            >
              <svg className="w-3.5 h-3.5 text-white/85" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0-4-4m4 4 4-4M4 20h16" />
              </svg>
              <span>Download CV</span>
            </a>
          </div>

          {/* Section Main 12-Col Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Tag: ■ Know More */}
            <div className="lg:col-span-3 pt-1">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700">
                <span className="w-2 h-2 rounded-[2px] bg-[#FF4422] inline-block shrink-0" />
                <span>Know More</span>
              </div>
            </div>

            {/* Right Main Editorial Statement */}
            <div className="lg:col-span-9 space-y-8">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-neutral-950 tracking-[-0.03em] leading-[1.18] max-w-4xl indent-12 sm:indent-24 lg:indent-32">
                {knowMoreTitle}
              </h2>

              {/* Rating Metric & Subtitle */}
              <div className="space-y-2.5 pt-6 border-t border-neutral-100 max-w-2xl">
                <div className="flex items-center gap-1 text-[#FF4422] text-sm tracking-tight">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </div>

                <h4 className="font-display font-bold text-neutral-950 text-sm sm:text-base">
                  {knowMoreSubtitle}
                </h4>

                <p className="text-neutral-500 text-xs sm:text-[13px] leading-relaxed">
                  {knowMoreParagraph}
                </p>
              </div>
            </div>
          </div>

          {/* 4. SECTION 3: FULL-WIDTH FEATURE BANNER IMAGE */}
          {banner1Image && (
            <div className="pt-4">
              <div className="rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200/80 shadow-lg">
                <img
                  src={banner1Image}
                  alt={`${title} Showcase`}
                  loading="lazy"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. SECTION 4: THE PROBLEM */}
      <section className="py-14 sm:py-20 bg-white text-neutral-900 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14 sm:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Tag: ■ Problem */}
            <div className="lg:col-span-3 pt-1">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700">
                <span className="w-2 h-2 rounded-[2px] bg-[#FF4422] inline-block shrink-0" />
                <span>Problem</span>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-9 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[32px] font-bold text-neutral-950 tracking-[-0.025em] leading-snug max-w-4xl">
                {problemTitle}
              </h2>

              <p className="text-neutral-500 text-xs sm:text-[13px] leading-relaxed max-w-3xl">
                {problemParagraph}
              </p>

              {/* Pagination Dots (● ○ ○ ○) */}
              <div className="flex items-center gap-1.5 pt-3">
                <span className="w-2 h-2 rounded-full bg-[#FF4422]" />
                <span className="w-2 h-2 rounded-full bg-neutral-300" />
                <span className="w-2 h-2 rounded-full bg-neutral-300" />
                <span className="w-2 h-2 rounded-full bg-neutral-300" />
              </div>
            </div>
          </div>

          {/* 2-Column Visual Comparison (AXA Legacy) OR Structured 2-Column Breakdown */}
          {comparisonImages && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {comparisonImages.map((imgItem, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl overflow-hidden ${imgItem.bg} border border-neutral-200/80 shadow-sm aspect-[4/3]`}
                >
                  <img
                    src={imgItem.src}
                    alt={imgItem.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {!comparisonImages && highlightsGrid && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {highlightsGrid.map((card, idx) => (
                <div
                  key={card.num}
                  className={`rounded-2xl p-6 sm:p-8 border space-y-5 ${
                    idx === 1
                      ? 'bg-[#141414] text-white border-[#141414]'
                      : 'bg-[#F7F7F7] text-neutral-900 border-neutral-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#FF4422]">
                      {card.num}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        idx === 1 ? 'bg-[#FF4422]' : 'bg-neutral-300'
                      }`}
                    />
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl tracking-tight">
                    {card.title[lang] || card.title.en}
                  </h3>
                  <ul className="space-y-2.5 pt-2 border-t border-current/10">
                    {card.items.map((point, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-2.5 text-xs sm:text-[13px] ${
                          idx === 1 ? 'text-white/80' : 'text-neutral-600'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4422] mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* SECTION 4B: SOLUTION */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-4">
            {/* Left Tag: ■ Solution */}
            <div className="lg:col-span-3 pt-1">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700">
                <span className="w-2 h-2 rounded-[2px] bg-[#FF4422] inline-block shrink-0" />
                <span>Solution</span>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-9 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[32px] font-bold text-neutral-950 tracking-[-0.025em] leading-snug max-w-4xl">
                {solutionTitle}
              </h2>

              <p className="text-neutral-500 text-xs sm:text-[13px] leading-relaxed max-w-3xl">
                {solutionParagraph}
              </p>

              {/* Pagination Dots (● ● ○ ○) */}
              <div className="flex items-center gap-1.5 pt-3">
                <span className="w-2 h-2 rounded-full bg-[#FF4422]" />
                <span className="w-2 h-2 rounded-full bg-[#FF4422]" />
                <span className="w-2 h-2 rounded-full bg-neutral-300" />
                <span className="w-2 h-2 rounded-full bg-neutral-300" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTION 5: FULL-WIDTH SECOND EXPERIENCE BANNER */}
      {banner2Image && (
        <section className="bg-white text-neutral-900 py-4 sm:py-6">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200/80 shadow-lg">
              <img
                src={banner2Image}
                alt={`${title} Experience Showcase`}
                loading="lazy"
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>
        </section>
      )}

      {/* 7. SECTION 6: CONCEPT */}
      <section className="py-14 sm:py-20 bg-white text-neutral-900 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Tag: ■ Concept */}
            <div className="lg:col-span-3 pt-1">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700">
                <span className="w-2 h-2 rounded-[2px] bg-[#FF4422] inline-block shrink-0" />
                <span>Concept</span>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-9 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[32px] font-bold text-neutral-950 tracking-[-0.025em] leading-snug max-w-4xl">
                {conceptTitle}
              </h2>

              <p className="text-neutral-500 text-xs sm:text-[13px] leading-relaxed max-w-3xl">
                {conceptParagraph}
              </p>

              {/* Pagination Dots (● ● ● ○) */}
              <div className="flex items-center gap-1.5 pt-3">
                <span className="w-2 h-2 rounded-full bg-[#FF4422]" />
                <span className="w-2 h-2 rounded-full bg-[#FF4422]" />
                <span className="w-2 h-2 rounded-full bg-[#FF4422]" />
                <span className="w-2 h-2 rounded-full bg-neutral-300" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SECTION 7: INTERACTIVE CANVAS PREVIEW (PAN & ZOOM LIKE GOOGLE MAPS) */}
      {canvasImage && (
        <section className="bg-white text-neutral-900 py-4 sm:py-6 pb-16">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <InteractiveCanvasViewer
              src={canvasImage}
              alt={`${title} Interactive Preview`}
              lang={lang}
            />
          </div>
        </section>
      )}

      {/* 9. SECTION 8: MORE WORKS GRID */}
      <section className="py-16 sm:py-24 bg-white text-neutral-900 relative overflow-hidden border-t border-neutral-100">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          {/* Header Bar */}
          <div className="flex items-center justify-between text-[11px] sm:text-xs font-medium text-neutral-600">
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-[2px] bg-[#FF4422] inline-block" />
              <span>More Works</span>
            </div>
            <span className="font-mono text-neutral-400">(02 — 07)</span>
            <span className="font-mono text-neutral-700">(©2025)</span>
          </div>

          {/* 2-Column Real Thumbnail Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            {moreWorksCatalog
              .filter((item) => item.id !== project.id)
              .slice(0, 2)
              .map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectProject && onSelectProject(item.id)}
                  className="rounded-2xl overflow-hidden bg-[#F7F7F7] border border-neutral-200/80 shadow-xs hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col justify-between"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="px-5 py-4 bg-[#F7F7F7] flex flex-wrap items-center justify-between gap-3">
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
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* 10. FOOTER & COPYRIGHT */}
      <Footer />

    </div>
  );
};

export default CaseStudyView;
