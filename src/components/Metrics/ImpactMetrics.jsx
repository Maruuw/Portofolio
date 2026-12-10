import { useLang } from '../../context/LanguageContext';

const ImpactMetrics = () => {
  const { lang } = useLang();

  const metrics = [
    {
      title: 'AXA Mandiri',
      category: lang === 'en' ? 'Contract — UI/UX Designer' : 'Kontrak — UI/UX Designer',
      desc: lang === 'en' ? 'Delivered 10+ HRIS modules & 100+ screens for Human Capital mobile app & CMS' : 'Menghasilkan 10+ modul HRIS & 100+ layar untuk aplikasi mobile & CMS Human Capital',
      color: 'border-l-blue-600',
    },
    {
      title: 'United Tractors',
      category: lang === 'en' ? 'Internship — Full-Stack Dev' : 'Magang — Full-Stack Dev',
      desc: lang === 'en' ? 'Built security platform solo with React.js, Laravel REST API, SQL & Docker' : 'Membangun platform keamanan mandiri dengan React.js, Laravel REST API, SQL & Docker',
      color: 'border-l-indigo-600',
    },
    {
      title: '9+ Projects',
      category: lang === 'en' ? 'Shipped & Delivered' : 'Dirilis & Dikirim',
      desc: lang === 'en' ? 'From enterprise internal tools to consumer-facing mobile apps' : 'Dari tools internal enterprise hingga aplikasi mobile konsumer',
      color: 'border-l-emerald-600',
    },
    {
      title: '2+ Years',
      category: lang === 'en' ? 'Industry Experience' : 'Pengalaman Industri',
      desc: lang === 'en' ? 'Financial services, heavy equipment, digital media sectors' : 'Sektor jasa keuangan, alat berat, dan media digital',
      color: 'border-l-violet-600',
    },
  ];

  return (
    <section className="py-8 relative">
      {/* Gradient divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-300/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-300/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((item, idx) => (
            <div 
              key={idx}
              className={`glass-card glass-card-hover p-5 rounded-xl border-l-4 ${item.color} flex flex-col justify-between`}
            >
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-slate-500">
                  {item.category}
                </span>
                <h4 className="font-display font-bold text-slate-900 text-lg mt-0.5">
                  {item.title}
                </h4>
              </div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;
