import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiBook, FiMapPin } from 'react-icons/fi';
import RevealOnScroll from '../ui/RevealOnScroll';
import SectionHeading from '../ui/SectionHeading';
import api from '../../utils/api';

const fmt = (date) =>
  date ? new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '';

export default function Experience() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.get('/experiences')
      .then(({ data }) => setItems(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = items.filter((i) => filter === 'all' || i.type === filter);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-10">
      <div className="w-full">
        <SectionHeading eyebrow="// journey" title="Experience & Education" />

        {/* Filter tabs */}
        <div className="flex justify-center gap-2 mb-16">
          {['all', 'work', 'education'].map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative px-5 py-2 rounded-full font-medium text-sm capitalize transition-colors ${
                  active ? 'text-white' : 'glass text-dark-text hover:text-dark-title'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="expFilter"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-600 to-accent shadow-lg shadow-primary-900/25"
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            );
          })}
        </div>

        {/* Loading skeletons */}
        {loading ? (
          <div className="space-y-6">
            {[1, 2].map((n) => (
              <div key={n} className="glass rounded-2xl p-6 animate-pulse h-36" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-dark-text italic">No entries to display yet.</p>
        ) : (
          <div className="relative">
            <div className="timeline-line hidden md:block" />

            <div className="space-y-8">
              {filtered.map((item, i) => (
                <RevealOnScroll key={item._id} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className={`relative flex flex-col md:flex-row gap-6 ${
                      i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Card */}
                    <div
                      onMouseMove={handleMouseMove}
                      className="md:w-5/12 glass spotlight-card rounded-2xl p-6 hover:border-primary-500/40 transition-all"
                    >
                      <div className="relative z-10">
                        <div className="flex items-start gap-3 mb-3">
                          <span
                            className={`p-2.5 rounded-xl shrink-0 ${
                              item.type === 'work'
                                ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400'
                                : 'bg-accent/10 text-accent'
                            }`}
                          >
                            {item.type === 'work' ? <FiBriefcase size={16} /> : <FiBook size={16} />}
                          </span>
                          <div>
                            <h3 className="font-display font-semibold text-dark-title leading-snug">
                              {item.title}
                            </h3>
                            <p className="text-primary-600 dark:text-primary-400 text-sm font-medium">
                              {item.organization}
                            </p>
                          </div>
                        </div>

                        {item.location && (
                          <div className="flex items-center gap-1.5 text-xs text-dark-text mb-2.5 font-mono">
                            <FiMapPin size={12} className="text-primary-500" />
                            <span>{item.location}</span>
                          </div>
                        )}

                        <p className="text-dark-text text-sm mb-3 leading-relaxed">{item.description}</p>

                        {item.startDate && (
                          <div className="flex items-center gap-2 text-xs text-dark-text font-mono">
                            <span>{fmt(item.startDate)}</span>
                            {(item.current || item.endDate) && (
                              <>
                                <span>→</span>
                                <span className={item.current ? 'text-emerald-500 font-semibold' : ''}>
                                  {item.current ? 'Present' : fmt(item.endDate)}
                                </span>
                              </>
                            )}
                          </div>
                        )}

                        {item.skills?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-dark-border">
                            {item.skills.map((s) => (
                              <span
                                key={s}
                                className="text-xs px-2.5 py-0.5 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full font-mono"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Center dot */}
                    <div className="hidden md:flex md:w-2/12 justify-center items-start pt-6">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        className="w-4 h-4 rounded-full border-2 border-primary-500 bg-dark-bg shadow-[0_0_12px_rgba(14,165,233,0.6)]"
                      />
                    </div>

                    {/* Spacer */}
                    <div className="hidden md:block md:w-5/12" />
                  </motion.div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
