import { useLang } from '../../context/LanguageContext';

const Intro = () => {
  const { lang } = useLang();

  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const showcaseCards = [
    {
      id: 'axa',
      image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('AXA_ME Mobile Experience Showcase.png')}`,
      alt: 'AXA~ME Mobile Experience Showcase — AXA Mandiri',
      target: '#projects',
    },
    {
      id: 'united-tractors',
      image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('United Tractors Digital Solutions Showcase.png')}`,
      alt: 'United Tractors Digital Solutions Showcase',
      target: '#projects',
    },
    {
      id: 'insertlive',
      image: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Insertlive Website Redesign Showcase.png')}`,
      alt: 'Insertlive Website Redesign Showcase',
      target: '#projects',
    },
  ];

  return (
    <section
      id="intro"
      className="py-20 sm:py-28 bg-white text-neutral-900 relative overflow-hidden"
    >
      {/* Subtle Organic Light-Gray Background Curves */}
      <div className="absolute -left-24 top-1/3 w-[380px] h-[520px] rounded-[80px] bg-neutral-100/75 rotate-12 pointer-events-none -z-0" />
      <div className="absolute -right-28 bottom-24 w-[420px] h-[420px] rounded-[90px] bg-neutral-100/70 -rotate-12 pointer-events-none -z-0" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-16 sm:space-y-20">
        {/* Top Centered Crosshair (+) */}
        <div className="flex justify-center">
          <span className="text-neutral-400 text-xs font-mono select-none">+</span>
        </div>

        {/* Top Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column Label */}
          <div className="lg:col-span-3 pt-1">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700">
              <span className="w-2 h-2 rounded-[2px] bg-[#FF4422] inline-block shrink-0" />
              <span>{lang === 'en' ? 'Hey, Just An Intro' : 'Hai, Perkenalan Singkat'}</span>
            </div>
          </div>

          {/* Right Column Editorial Statement & Sub-details */}
          <div className="lg:col-span-9 space-y-10">
            {/* Main Editorial Headline with First-Line Indent */}
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-neutral-950 tracking-[-0.03em] leading-[1.18] max-w-4xl indent-12 sm:indent-24 lg:indent-32">
              {lang === 'en'
                ? 'A UI/UX Designer with 2+ years of experience who also builds and tests. From research and high-fidelity design to React.js development and QA, I carry a product from idea to release.'
                : 'Seorang UI/UX Designer dengan 2+ tahun pengalaman yang juga membangun dan menguji produk. Mulai dari riset dan desain high-fidelity hingga pengembangan React.js dan QA, saya membawa produk dari ide hingga rilis.'}
            </h2>

            {/* Pill CTA Button */}
            <div>
              <button
                onClick={() => handleNavClick('#contact')}
                className="inline-flex items-center gap-3 pl-1.5 pr-5 py-1.5 rounded-full bg-[#F2F2F2] hover:bg-[#E7E7E7] text-neutral-900 font-semibold text-xs transition-all cursor-pointer group"
              >
                <span className="w-7 h-7 rounded-full bg-[#FF4422] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
                <span>{lang === 'en' ? 'Get in touch' : 'Hubungi Saya'}</span>
              </button>
            </div>

            {/* 2-Column Sub-details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-14 pt-6 max-w-4xl">
              <div className="space-y-2">
                <h3 className="font-display font-bold text-neutral-950 text-sm">
                  {lang === 'en' ? 'From Insight to Interface' : 'Dari Riset ke Antarmuka'}
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                  {lang === 'en'
                    ? 'I turn user research and business requirements into clear, high-fidelity designs, from wireframes to prototypes. Because I also write React.js, I know what ships cleanly.'
                    : 'Saya mengubah riset pengguna dan kebutuhan bisnis menjadi desain high-fidelity yang jelas, mulai dari wireframe hingga prototipe. Karena saya juga menulis React.js, saya memahami apa yang bisa dirilis dengan rapi.'}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-bold text-neutral-950 text-sm">
                  {lang === 'en' ? 'Collaborate with Me' : 'Kolaborasi Bersama Saya'}
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                  {lang === 'en'
                    ? "Need a full product design process, a usability audit, or a designer who can work closely with developers and QA? Let's talk."
                    : 'Butuh proses desain produk yang lengkap, audit usabilitas, atau desainer yang dapat bekerja erat dengan developer dan QA? Mari berdiskusi.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Card Image Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
          {showcaseCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => handleNavClick(card.target)}
              className="group rounded-2xl overflow-hidden bg-neutral-100 aspect-[16/10] relative shadow-sm hover:shadow-xl border border-neutral-200/80 transition-all duration-300 cursor-pointer text-left"
            >
              <img
                src={card.image}
                alt={card.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Intro;
