import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiLayers, FiSmartphone, FiMapPin } from 'react-icons/fi';
import RevealOnScroll from '../ui/RevealOnScroll';
import SectionHeading from '../ui/SectionHeading';
import api, { resolveImageUrl } from '../../utils/api';

const highlights = [
  { icon: FiLayers, value: '6+', label: 'Shipped Projects', sub: 'Web, API & Android' },
  { icon: FiCode, value: 'MERN', label: 'Core Web Stack', sub: 'React, Next.js & Node' },
  { icon: FiSmartphone, value: 'Kotlin', label: 'Android & AI', sub: 'Room, Coroutines & ML' },
  { icon: FiMapPin, value: 'Ethiopia', label: 'Debre Birhan', sub: 'Open to Remote' },
];

export default function About() {
  const [adminInfo, setAdminInfo] = useState(null);

  useEffect(() => {
    api.get('/auth/public-admin')
      .then(({ data }) => setAdminInfo(data))
      .catch(() => {});
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="about" className="pt-12 pb-20 px-4 sm:px-6 lg:px-10">
      <div className="w-full">
        <SectionHeading eyebrow="// about.me" title="Who I Am" />

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Avatar + Mini Terminal Card */}
          <RevealOnScroll className="lg:col-span-5 flex flex-col items-center gap-6">
            <div className="relative mx-auto w-64 h-64 sm:w-72 sm:h-72">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-primary-500/35"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-dashed border-accent/25"
              />
              <div className="absolute inset-8 rounded-full glass animate-glow overflow-hidden flex items-center justify-center">
                {adminInfo?.profileImage ? (
                  <img
                    src={resolveImageUrl(adminInfo.profileImage)}
                    alt="Yirgalem Zegeye"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-7xl select-none">👨‍💻</span>
                )}
              </div>
            </div>

            {/* Code snippet badge */}
            <div className="w-full max-w-xs glass rounded-2xl p-4 font-mono text-xs text-dark-text border border-dark-border">
              <div className="flex items-center gap-1.5 mb-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-[11px] opacity-60">profile.ts</span>
              </div>
              <p><span className="text-accent">const</span> <span className="text-primary-500">focus</span> = [</p>
              <p className="pl-3 text-dark-title">&apos;Distributed Systems&apos;,</p>
              <p className="pl-3 text-dark-title">&apos;Real-Time Apps&apos;,</p>
              <p className="pl-3 text-dark-title">&apos;Android &amp; AI&apos;</p>
              <p>];</p>
            </div>
          </RevealOnScroll>

          {/* Bio + Bento Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <RevealOnScroll delay={0.1}>
              <div className="glass rounded-2xl p-6 sm:p-8 space-y-4">
                <p className="text-dark-text text-base sm:text-lg leading-relaxed">
                  I&apos;m a passionate{' '}
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">
                    Software Engineering student &amp; Full-Stack Developer
                  </span>{' '}
                  from{' '}
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">
                    Ethiopia
                  </span>
                  , focused on building modern, reliable, and user-friendly software systems.
                </p>

                <p className="text-dark-text leading-relaxed">
                  I work across the stack with{' '}
                  <span className="text-accent font-semibold">
                    JavaScript, TypeScript, React, Next.js, Node.js, Express, Python, Kotlin, and SQL/NoSQL databases
                  </span>
                  —shipping multi-vendor marketplaces, real-time collaborative editors, university platforms, and Android apps.
                </p>

                <p className="text-dark-text leading-relaxed">
                  I care deeply about{' '}
                  <span className="text-accent font-semibold">
                    clean architecture, fault tolerance, AI integration, and system design
                  </span>
                  , turning complex ideas into practical products.
                </p>
              </div>
            </RevealOnScroll>

            {/* Bento Highlights */}
            <RevealOnScroll delay={0.25}>
              <div className="grid grid-cols-2 gap-4">
                {highlights.map(({ icon: Icon, value, label, sub }) => (
                  <motion.div
                    key={label}
                    onMouseMove={handleMouseMove}
                    whileHover={{ y: -3 }}
                    className="glass spotlight-card rounded-2xl p-5 transition-all"
                  >
                    <div className="relative z-10 flex items-start justify-between mb-3">
                      <span className="font-display text-2xl sm:text-3xl font-bold gradient-text">
                        {value}
                      </span>
                      <span className="p-2 rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400">
                        <Icon size={18} />
                      </span>
                    </div>
                    <div className="relative z-10 text-dark-title font-semibold text-sm">{label}</div>
                    <div className="relative z-10 text-dark-text text-xs mt-0.5">{sub}</div>
                  </motion.div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
