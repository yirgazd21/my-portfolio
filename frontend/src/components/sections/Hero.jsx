import { useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiMail, FiArrowDown, FiArrowRight, FiCopy, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';

const EMAIL = 'yirgazdofficial@gmail.com';

const socials = [
  { icon: FiGithub, href: 'https://github.com/yirgazd21', label: 'GitHub' },
  { icon: FiMail, href: `mailto:${EMAIL}`, label: 'Email' },
];

const QUICK_STACK = ['React', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Kotlin'];

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      toast.success('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-8 lg:px-12 pt-28 pb-20 relative overflow-hidden bg-grid"
    >
      {/* Radial fade mask over grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,var(--bg-color)_80%)] pointer-events-none" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/15 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        {/* Status & Copy Email Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 glass rounded-full pl-4 pr-2 py-1.5 mb-8 shadow-lg shadow-primary-900/5"
        >
          <span className="flex items-center gap-2 text-dark-text text-xs sm:text-sm font-mono">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
            </span>
            Available for opportunities
          </span>
          <span className="text-dark-border hidden sm:inline">|</span>
          <button
            type="button"
            onClick={copyEmail}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-500/10 hover:bg-primary-500/20 text-primary-600 dark:text-primary-400 text-xs font-mono transition-colors"
            title="Copy email address"
          >
            {copied ? <FiCheck size={12} /> : <FiCopy size={12} />}
            {copied ? 'Copied!' : EMAIL}
          </button>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-dark-title mb-5 leading-[1.05] tracking-tight"
        >
          Hi, I&apos;m{' '}
          <span className="gradient-text">Yirgalem Zegeye</span>
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-lg sm:text-xl md:text-2xl text-dark-text font-mono mb-6 h-8 flex items-center justify-center"
        >
          <span className="text-primary-500 mr-2">&gt;</span>
          <TypeAnimation
            sequence={[
              'Full-Stack Developer', 2000,
              'MERN & Next.js Engineer', 2000,
              'Android & Kotlin Developer', 2000,
              'AI Solutions Builder', 2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-dark-text max-w-2xl text-base sm:text-lg leading-relaxed mb-10"
        >
          Software Engineering student &amp; full-stack developer building scalable web platforms,
          real-time collaborative apps, and AI-powered mobile &amp; backend systems.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-10"
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(14,165,233,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-7 py-3.5 bg-gradient-to-r from-primary-600 to-accent hover:opacity-95 text-white font-semibold rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-primary-600/25"
          >
            Explore Projects <FiArrowRight size={18} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-7 py-3.5 glass hover:border-primary-500 text-dark-title font-semibold rounded-xl transition-all"
          >
            Get In Touch
          </motion.button>
        </motion.div>

        {/* Socials + Quick Tech Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.15, y: -2 }}
                className="p-3 glass rounded-xl text-dark-text hover:text-primary-500 hover:border-primary-500/40 transition-colors"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 max-w-xl">
            {QUICK_STACK.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-3 py-1 glass rounded-full text-dark-text"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-dark-text z-10"
      >
        <span className="text-[10px] font-mono tracking-[0.25em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <FiArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
