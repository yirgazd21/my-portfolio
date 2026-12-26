import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import RevealOnScroll from '../ui/RevealOnScroll';
import SectionHeading from '../ui/SectionHeading';
import api from '../../utils/api';

const CATEGORIES = ['All', 'Languages', 'Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Tools', 'Other'];

const getValidIconClass = (iconStr) => {
  if (!iconStr) return '';
  const name = iconStr.trim();
  if (name === 'ri-reactis-line') return 'ri-reactjs-line';
  if (name === 'ri-node-is') return 'ri-node-js';
  return name;
};

const getBrandColorStyle = (iconName) => {
  if (!iconName) return '#0ea5e9';
  const name = iconName.toLowerCase();
  if (name.includes('react')) return '#61dafb';
  if (name.includes('node')) return '#339933';
  if (name.includes('css') || name.includes('tailwind')) return '#38bdf8';
  if (name.includes('html')) return '#e34f26';
  if (name.includes('js') || name.includes('javascript')) return '#f7df1e';
  if (name.includes('database') || name.includes('postgres') || name.includes('sql')) return '#336791';
  if (name.includes('leaf') || name.includes('mongo')) return '#47a248';
  if (name.includes('docker')) return '#2496ed';
  if (name.includes('cloud') || name.includes('aws')) return '#ff9900';
  if (name.includes('git') || name.includes('github')) return '#f05032';
  if (name.includes('figma')) return '#f24e1e';
  if (name.includes('animation') || name.includes('framer')) return '#e91e63';
  return '#0ea5e9';
};

function SkillCard({ skill, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const validIcon = getValidIconClass(skill.icon);
  const isRemix = validIcon.startsWith('ri-');

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      whileHover={{ y: -4, borderColor: 'rgba(14, 165, 233, 0.45)' }}
      className="glass spotlight-card rounded-2xl p-5 border border-dark-border transition-all"
    >
      <div className="relative z-10 flex items-center gap-3.5 mb-3">
        <span
          className="text-2xl shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-dark-bg/80 border border-dark-border shadow-inner"
          style={{ color: isRemix ? getBrandColorStyle(validIcon) : undefined }}
        >
          {isRemix ? <i className={`${validIcon} text-2xl`} /> : skill.icon || '⚙️'}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center mb-1.5 gap-2">
            <span className="text-dark-title font-semibold text-sm truncate">{skill.name}</span>
            <span className="text-primary-600 dark:text-primary-400 text-xs font-mono shrink-0">
              {skill.proficiency}%
            </span>
          </div>
          <div className="h-1.5 bg-dark-border rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: `${skill.proficiency}%` } : {}}
              transition={{ duration: 1.1, delay: index * 0.04 + 0.25, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent"
            />
          </div>
        </div>
      </div>
      <span className="relative z-10 inline-block text-[11px] text-dark-text font-mono px-2.5 py-0.5 bg-dark-bg/70 border border-dark-border rounded-full">
        {skill.category}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState('All');

  useEffect(() => {
    api.get('/skills')
      .then(({ data }) => setSkills(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const majorSkills = skills.filter((s) => s.major);
  const allTabSkills = majorSkills.length > 0 ? majorSkills : skills;

  const visibleCategories = CATEGORIES.filter(
    (cat) => cat === 'All' || skills.some((s) => s.category === cat)
  );
  const filtered = active === 'All' ? allTabSkills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-10">
      <div className="w-full">
        <SectionHeading
          eyebrow="// stack"
          title="Skills & Technologies"
          subtitle="Core technologies on All — select a tab to explore every language, framework, and tool."
        />

        {/* Category filter */}
        <RevealOnScroll>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {visibleCategories.map((cat) => {
              const isSelected = active === cat;
              const count = cat === 'All' ? allTabSkills.length : skills.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    isSelected ? 'text-white' : 'glass text-dark-text hover:text-dark-title'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skillFilter"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-600 to-accent shadow-md shadow-primary-600/25"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                  {!loading && (
                    <span className={`relative z-10 text-[11px] font-mono ${isSelected ? 'text-white/80' : 'opacity-60'}`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="glass rounded-2xl p-5 h-28 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-dark-text italic">No skills found in this category.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((skill, i) => (
              <SkillCard key={skill._id} skill={skill} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
