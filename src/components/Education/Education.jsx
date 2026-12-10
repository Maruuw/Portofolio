import { useLang } from '../../context/LanguageContext';
import { educations, honorsAndAwards } from '../../data/education';

const Education = () => {
  const { lang } = useLang();

  return (
    <section id="education" className="py-20 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-semibold uppercase">
            <span>✦ {lang === 'en' ? 'Academic & Achievements' : 'Pendidikan & Penghargaan'}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight italic-clear">
            Education &amp; <span className="text-blue-600">Competition Awards</span>
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            {lang === 'en'
              ? 'Academic background from Universitas Mercu Buana and competition recognitions.'
              : 'Latar belakang akademik dari Universitas Mercu Buana dan penghargaan kompetisi.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Formal Education */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display font-bold text-slate-900 text-xl flex items-center gap-2">
              <span>🎓</span>
              <span>{lang === 'en' ? 'Formal Education' : 'Pendidikan Formal'}</span>
            </h3>

            <div className="space-y-4">
              {educations.map((edu) => (
                <div key={edu.id} className="glass-card rounded-2xl p-6 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono font-bold text-blue-600 uppercase">
                        {edu.faculty[lang]}
                      </span>
                      <h4 className="font-display font-bold text-slate-900 text-lg">
                        {edu.degree[lang]}
                      </h4>
                      <p className="text-sm font-semibold text-slate-700">{edu.institution}</p>
                    </div>

                    <div className="text-right">
                      <span className="px-3 py-1 rounded-full bg-slate-200/70 text-slate-700 text-xs font-mono font-medium block">
                        {edu.period.start} — {edu.period.end}
                      </span>
                      {edu.gpa && (
                        <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold font-mono">
                          IPK {edu.gpa}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-200/60">
                    {edu.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Honors & Awards */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display font-bold text-slate-900 text-xl flex items-center gap-2">
              <span>🏆</span>
              <span>{lang === 'en' ? 'Honors & Competition Awards' : 'Penghargaan Kompetisi'}</span>
            </h3>

            <div className="space-y-4">
              {honorsAndAwards.map((award) => (
                <div key={award.id} className="glass-card !bg-amber-50/40 !border-amber-200/60 rounded-2xl p-6 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{award.icon}</span>
                    <span className="text-xs font-mono text-amber-800 font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300/80">
                      {award.period}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-slate-900 text-base">
                    {award.title[lang]}
                  </h4>
                  <div className="text-xs font-semibold text-amber-900">
                    {award.event[lang]}
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed pt-1">
                    {award.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;
