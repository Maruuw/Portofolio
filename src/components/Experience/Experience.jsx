import { useLang } from '../../context/LanguageContext';
import { experiences } from '../../data/experience';

const Experience = () => {
  const { lang } = useLang();

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Section Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-indigo-50/30 -z-10"></div>
      <div className="absolute top-[20%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-indigo-100/30 blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-300/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-semibold uppercase">
            <span>✦ {lang === 'en' ? 'Professional Timeline' : 'Pengalaman Kerja'}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight italic-clear">
            Work Experience &amp; <span className="text-blue-600">Career History</span>
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            {lang === 'en'
              ? 'My professional journey across financial services, heavy equipment, and digital media industries.'
              : 'Perjalanan profesional saya di industri layanan keuangan, alat berat, dan media digital.'}
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="relative border-l-2 border-slate-200 ml-4 sm:ml-8 space-y-10">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative pl-6 sm:pl-10 group">
              
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center text-sm shadow-xs group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {exp.logo}
              </div>

              {/* Card Container */}
              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 space-y-4">
                
                {/* Header Row */}
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200/80 pb-4">
                  <div>
                    <span className="text-xs font-mono font-semibold text-blue-600 uppercase tracking-wider">
                      {exp.type[lang]} • {exp.location}
                    </span>
                    <h3 className="font-display font-bold text-slate-900 text-xl mt-0.5">
                      {exp.role[lang]}
                    </h3>
                    <div className="text-sm font-semibold text-slate-700">
                      {exp.company}
                    </div>
                  </div>

                  <div className="px-3 py-1 rounded-full bg-slate-200/70 text-slate-700 text-xs font-mono font-medium">
                    {exp.period.start} — {exp.period.end}
                  </div>
                </div>

                {/* Achievements List */}
                <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                  {exp.description[lang].map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-blue-600 font-bold mt-1 text-xs">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Key Achievement Highlight */}
                {exp.achievement && (
                  <div className="rounded-xl bg-[#FFF0EE]/80 border border-[#FF4422]/20 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-[13px] text-neutral-800">
                    <span className="px-2 py-0.5 rounded-md bg-[#FF4422] text-white font-mono text-[10px] font-bold uppercase tracking-wider shrink-0 mt-0.5">
                      {lang === 'en' ? 'Impact' : 'Capaian'}
                    </span>
                    <span className="font-medium leading-relaxed">{exp.achievement[lang]}</span>
                  </div>
                )}

                {/* Skill Badges */}
                <div className="pt-2 flex flex-wrap gap-1.5 border-t border-slate-200/60">
                  {exp.skills.map((skill, j) => (
                    <span key={j} className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-mono">
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
