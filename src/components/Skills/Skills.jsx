import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '../../context/LanguageContext';

const categories = [
  { id: 'all', num: '00', label: { en: 'All', id: 'Semua' } },
  { id: 'design', num: '01', label: { en: 'UI/UX Design', id: 'Desain UI/UX' } },
  { id: 'frontend', num: '02', label: { en: 'Frontend', id: 'Frontend' } },
  { id: 'backend', num: '03', label: { en: 'Backend & DevOps', id: 'Backend & DevOps' } },
  { id: 'qa', num: '04', label: { en: 'Analysis & QA', id: 'Analisis & QA' } },
];

const allSkills = [
  { name: 'Figma', category: 'design', tag: 'Design' },
  { name: 'UI/UX Design', category: 'design', tag: 'Design' },
  { name: 'User Research', category: 'design', tag: 'Design' },
  { name: 'User Flow Mapping', category: 'design', tag: 'Design' },
  { name: 'Wireframing', category: 'design', tag: 'Design' },
  { name: 'Interactive Prototyping', category: 'design', tag: 'Design' },
  { name: 'Design Systems', category: 'design', tag: 'Design' },
  { name: 'Adobe Creative Suite', category: 'design', tag: 'Design' },

  { name: 'React.js', category: 'frontend', tag: 'Frontend' },
  { name: 'JavaScript (ES6+)', category: 'frontend', tag: 'Frontend' },
  { name: 'HTML5 & CSS3', category: 'frontend', tag: 'Frontend' },
  { name: 'Tailwind CSS', category: 'frontend', tag: 'Frontend' },
  { name: 'Bootstrap', category: 'frontend', tag: 'Frontend' },

  { name: 'Laravel REST API', category: 'backend', tag: 'Backend' },
  { name: 'PHP', category: 'backend', tag: 'Backend' },
  { name: 'SQL / MySQL', category: 'backend', tag: 'Backend' },
  { name: 'Docker', category: 'backend', tag: 'DevOps' },
  { name: 'Git & GitHub', category: 'backend', tag: 'DevOps' },

  { name: 'PRD Authoring', category: 'qa', tag: 'Analysis' },
  { name: 'Business Analysis', category: 'qa', tag: 'Analysis' },
  { name: 'Test Cases', category: 'qa', tag: 'QA' },
  { name: 'Usability Testing', category: 'qa', tag: 'QA' },
  { name: 'UAT & API Testing', category: 'qa', tag: 'QA' },
  { name: 'Jira & Tableau', category: 'qa', tag: 'Tools' },
];

const Skills = () => {
  const { lang } = useLang();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState('Figma');

  const visibleSkills =
    activeTab === 'all' ? allSkills : allSkills.filter((s) => s.category === activeTab);

  return (
    <section id="skills" className="py-14 sm:py-16 bg-white text-neutral-900 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
        {/* Top Metadata Strip */}
        <div className="flex items-center justify-between text-[11px] sm:text-xs text-neutral-600 font-medium border-t border-neutral-100 pt-6">
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-[2px] bg-[#FF4422] inline-block" />
            <span>{lang === 'en' ? 'Capabilities & Stack' : 'Kapabilitas & Teknologi'}</span>
          </div>
          <span className="font-mono text-neutral-400">(©® — 05)</span>
          <span className="font-mono text-neutral-700">©2025</span>
        </div>

        {/* Compact Header + Interactive Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-neutral-950 tracking-[-0.03em]">
              {lang === 'en' ? 'Skills & Toolkit' : 'Keahlian & Teknologi'}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 max-w-xl">
              {lang === 'en'
                ? 'Filter by discipline to explore the tools and stack I use from discovery to deployment.'
                : 'Filter berdasarkan bidang untuk melihat tools dan teknologi dari riset hingga deployment.'}
            </p>
          </div>

          {/* Animated Pill Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#F4F4F4] p-1 rounded-full self-start lg:self-auto">
            {categories.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skillsActiveTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#141414]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className={`font-mono text-[10px] ${isActive ? 'text-[#FF4422]' : 'text-neutral-400'}`}>
                      {cat.num}
                    </span>
                    <span>{cat.label[lang]}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Interactive Animated Skill Grid */}
        <motion.div layout className="flex flex-wrap gap-2.5">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => {
              const isSelected = selectedSkill === skill.name;
              return (
                <motion.button
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.2 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => setSelectedSkill(skill.name)}
                  className={`group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#141414] text-white border-[#141414] shadow-md'
                      : 'bg-[#F7F7F7] text-neutral-800 border-neutral-200/80 hover:border-[#FF4422]/40 hover:bg-white'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${
                      isSelected ? 'bg-[#FF4422]' : 'bg-neutral-300 group-hover:bg-[#FF4422]'
                    }`}
                  />
                  <span>{skill.name}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                      isSelected
                        ? 'bg-white/10 text-white/75'
                        : 'bg-white text-neutral-400 border border-neutral-200/70'
                    }`}
                  >
                    {skill.tag}
                  </span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Compact Single-Row Languages Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-neutral-100 text-xs">
          <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
            {lang === 'en' ? 'Languages' : 'Bahasa'}
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F7F7F7] border border-neutral-200/80">
              <span className="font-mono text-[10px] font-bold text-neutral-500">ID</span>
              <span className="font-semibold text-neutral-900">Indonesian</span>
              <span className="text-[11px] text-[#FF4422] font-medium">· Native</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F7F7F7] border border-neutral-200/80">
              <span className="font-mono text-[10px] font-bold text-neutral-500">GB</span>
              <span className="font-semibold text-neutral-900">English</span>
              <span className="text-[11px] text-neutral-500 font-medium">· Intermediate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
