const LogoBar = () => {
  const logos = [
    {
      id: 'transtv',
      name: 'Trans TV',
      src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Transtv.png')}`,
      imgClass: 'h-7 sm:h-9',
    },
    {
      id: 'united-tractors',
      name: 'PT United Tractors Tbk',
      src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('United tractors.png')}`,
      imgClass: 'h-10 sm:h-12',
    },
    {
      id: 'gamelab',
      name: 'GameLab Indonesia',
      src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('Game lab.png')}`,
      imgClass: 'h-12 sm:h-16',
    },
    {
      id: 'axa-mandiri',
      name: 'PT AXA Mandiri Financial Services',
      src: `${import.meta.env.BASE_URL}images/${encodeURIComponent('axa mandiri.png')}`,
      imgClass: 'h-8 sm:h-10',
    },
  ];

  // Duplicate twice per half so the marquee fills wide viewports seamlessly
  const halfTrack = [...logos, ...logos];
  const trackItems = [...halfTrack, ...halfTrack];

  return (
    <section className="py-12 sm:py-16 bg-white overflow-hidden select-none relative">
      {/* Top Centered Crosshair (+) */}
      <div className="flex justify-center mb-10 sm:mb-12">
        <span className="text-neutral-400 text-xs font-mono">+</span>
      </div>

      {/* Infinite Horizontal Logo Slider */}
      <div className="relative w-full border-y border-neutral-100">
        {/* Soft Edge Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex w-max animate-logo-marquee">
          {trackItems.map((logo, idx) => (
            <div
              key={`${logo.id}-${idx}`}
              className="w-[220px] sm:w-[270px] lg:w-[300px] h-28 sm:h-36 shrink-0 border-r border-neutral-100 flex items-center justify-center px-8 bg-white group"
              title={logo.name}
            >
              <img
                src={logo.src}
                alt={logo.name}
                loading="lazy"
                className={`${logo.imgClass} w-auto object-contain transition-transform duration-300 group-hover:scale-105`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoBar;
