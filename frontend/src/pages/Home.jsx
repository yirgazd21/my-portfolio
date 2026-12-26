import { motion, useScroll, useSpring } from 'framer-motion';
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
      <footer className="relative z-10 text-center py-8 px-6 text-dark-text text-sm font-mono border-t border-dark-border glass">
        <p>
          Built with <span className="text-primary-600 dark:text-primary-400">MERN</span> +{' '}
          <span className="text-accent">Framer Motion</span> · © {new Date().getFullYear()} Yirgalem Zegeye
        </p>
      </footer>
    </div>
  );
}
