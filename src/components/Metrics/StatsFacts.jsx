import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useLang } from '../../context/LanguageContext';

const AnimatedCounter = ({ target, suffix = '+', startAnimation }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;

    let frameId;
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic so the count decelerates smoothly into the final number
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, startAnimation]);

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
};

const StatsFacts = () => {
  const { lang } = useLang();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.25,
  });

  const stats = [
    {
      id: 'years',
      target: 2,
      suffix: '+',
      title: lang === 'en' ? 'Years Experience' : 'Tahun Pengalaman',
      desc:
        lang === 'en'
          ? 'In the UI/UX design & full-stack industry field.'
          : 'Di bidang desain UI/UX & pengembangan full-stack.',
    },
    {
      id: 'projects',
      target: 5,
      suffix: '+',
      title: lang === 'en' ? 'Projects Done' : 'Proyek Selesai',
      desc:
        lang === 'en'
          ? 'Designed, built, and shipped across platforms.'
          : 'Dirancang, dibangun, dan dirilis di berbagai platform.',
    },
    {
      id: 'modules',
      target: 20,
      suffix: '+',
      title: lang === 'en' ? 'Modules Created' : 'Modul Dibuat',
      desc:
        lang === 'en'
          ? 'Delivered across enterprise HRIS & security systems.'
          : 'Dikerjakan di berbagai sistem HRIS & keamanan perusahaan.',
    },
  ];

  return (
    <section
      ref={ref}
      id="stats"
      className="py-20 sm:py-28 bg-white text-neutral-900 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column Label */}
          <div className="lg:col-span-3 pt-1">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700">
              <span className="w-2 h-2 rounded-[2px] bg-[#FF4422] inline-block shrink-0" />
              <span>{lang === 'en' ? 'Stats & Facts' : 'Statistik & Fakta'}</span>
            </div>
          </div>

          {/* Right Column Editorial Statement */}
          <div className="lg:col-span-9">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-neutral-950 tracking-[-0.03em] leading-[1.18] max-w-4xl indent-12 sm:indent-24 lg:indent-32">
              {lang === 'en'
                ? "Numbers I can stand behind. Here's what I've designed, built, and shipped so far."
                : 'Angka yang dapat saya pertanggungjawabkan. Inilah yang telah saya rancang, bangun, dan rilis sejauh ini.'}
            </h2>
          </div>
        </div>

        {/* 3-Column Animated Counter Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 pt-4">
          {stats.map((item) => (
            <div key={item.id} className="space-y-5">
              <div className="font-display font-bold text-6xl sm:text-7xl lg:text-[84px] tracking-[-0.04em] leading-none text-neutral-950">
                <AnimatedCounter target={item.target} suffix={item.suffix} startAnimation={inView} />
              </div>

              <div className="pt-4 border-t border-neutral-200/90 space-y-1">
                <h3 className="font-display font-bold text-neutral-950 text-base sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsFacts;
