import { motion, useScroll, useSpring } from 'framer-motion';
import { FiGithub, FiMail, FiArrowUp } from 'react-icons/fi';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Contact from '../components/sections/Contact';
import ParticleBackground from '../components/ui/ParticleBackground';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="bg-dark-bg min-h-screen noise relative">
      {/* Top scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary-500 via-accent to-cyan-400 origin-left z-[60]"
      />
      <ParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="relative z-10 px-4 sm:px-6 lg:px-10 py-8 border-t border-dark-border glass">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-dark-text">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-dark-title">
              <span className="gradient-text">&lt;</span>YZ Dev<span className="gradient-text">/&gt;</span>
            </span>
            <span className="text-dark-border">·</span>
            <span className="font-mono text-xs">© {new Date().getFullYear()} Yirgalem Zegeye</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/yirgazd21"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 glass rounded-xl text-dark-text hover:text-primary-500 transition-colors"
            >
              <FiGithub size={16} />
            </a>
            <a
              href="mailto:yirgazdofficial@gmail.com"
              aria-label="Email"
              className="p-2 glass rounded-xl text-dark-text hover:text-primary-500 transition-colors"
            >
              <FiMail size={16} />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1.5 px-3 py-2 glass rounded-xl text-xs font-mono text-dark-text hover:text-dark-title transition-colors"
            >
              Top <FiArrowUp size={14} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
