import { motion } from 'framer-motion';
import { useLang } from '../../context/LanguageContext';

const Hero = () => {
  const { lang } = useLang();

  return (
    <section
      id="home"
      className="relative min-h-screen w-full bg-[#141414] text-white overflow-hidden flex flex-col justify-end"
    >
      {/* Full-bleed Studio Portrait Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/damar_hd_1440x800.png`}
          alt="Damar Pratama Ristadias Hariyanto"
          className="w-full h-full object-cover object-top select-none pointer-events-none"
        />
        {/* Subtle studio vignette for crisp edge contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/35 pointer-events-none" />
      </div>

      {/* Main Content Overlay */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-3 sm:pb-5 pt-28 flex flex-col justify-end flex-1">
        {/* Right-aligned Intro Bio (above Download CV) */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="self-end text-right max-w-[240px] sm:max-w-[270px] mb-10 sm:mb-16 md:mb-20 lg:mb-24"
        >
          <p className="text-xs sm:text-sm md:text-[15px] font-medium text-white/95 leading-snug tracking-tight drop-shadow">
            {lang === 'en' ? (
              <>
                Hi, I&apos;m Damar —
                <br />
                UI/UX Designer &amp; Full-Stack
                <br />
                with over 2 years
                <br />
                experience
              </>
            ) : (
              <>
                Hi, Saya Damar —
                <br />
                UI/UX Designer &amp; Full-Stack
                <br />
                dengan 2+ tahun
                <br />
                pengalaman
              </>
            )}
          </p>
        </motion.div>

        {/* Bottom Row: Vertical ©2025 + Giant "Portofolio" + Bottom-Right Download CV */}
        <div className="relative w-full flex items-end justify-between gap-4">
          {/* Left + Center Giant Display Typography */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="flex items-end gap-1.5 sm:gap-2.5 select-none w-full"
          >
            {/* Vertical Stacked ©2025 */}
            <div
              aria-label="©2025"
              className="flex flex-col items-center justify-between font-display font-extrabold text-white text-sm sm:text-xl md:text-2xl lg:text-[26px] leading-[0.9] pb-1 sm:pb-2 shrink-0"
            >
              <span>©</span>
              <span>2</span>
              <span>0</span>
              <span>2</span>
              <span>5</span>
            </div>

            {/* Oversized Translucent-Blend "Portofolio" */}
            <h1 className="font-display font-black text-[14.5vw] sm:text-[13.5vw] lg:text-[12.5vw] xl:text-[180px] leading-[0.8] tracking-[-0.045em] text-white/90 mix-blend-difference">
              Portofolio
            </h1>
          </motion.div>

          {/* Bottom-Right Download CV Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="hidden sm:block shrink-0 pb-2 md:pb-4 z-20"
          >
            <a
              href={`${import.meta.env.BASE_URL}CV_Damar_Pratama_Ristadias_Hariyanto.pdf`}
              download="CV_Damar_Pratama_Ristadias_Hariyanto.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#161616]/90 hover:bg-[#242424] text-white text-xs font-medium border border-white/15 shadow-xl backdrop-blur-md transition-all whitespace-nowrap"
            >
              <svg className="w-3.5 h-3.5 text-white/85" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0-4-4m4 4 4-4M4 20h16" />
              </svg>
              <span>Download CV</span>
            </a>
          </motion.div>
        </div>

        {/* Mobile Download CV Button */}
        <div className="sm:hidden mt-4 flex justify-end">
          <a
            href={`${import.meta.env.BASE_URL}CV_Damar_Pratama_Ristadias_Hariyanto.pdf`}
            download="CV_Damar_Pratama_Ristadias_Hariyanto.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#161616]/90 hover:bg-[#242424] text-white text-xs font-medium border border-white/15 shadow-xl"
          >
            <svg className="w-3.5 h-3.5 text-white/85" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0-4-4m4 4 4-4M4 20h16" />
            </svg>
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
