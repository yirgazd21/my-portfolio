import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = ['home', ...NAV_LINKS.map((l) => l.href.slice(1))];
      const scrollPos = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActive(`#${sections[i]}`);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    setActive(href);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pt-3 pointer-events-none"
    >
      <div
        className={`w-full px-5 py-3 rounded-2xl flex items-center justify-between transition-all duration-300 pointer-events-auto ${
          scrolled
            ? 'glass shadow-xl shadow-primary-900/10'
            : 'bg-transparent border border-transparent'
        }`}
      >
        {/* Logo */}
        <motion.a
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
          className="font-display font-bold text-lg sm:text-xl text-dark-title flex items-center gap-1"
          whileHover={{ scale: 1.04 }}
        >
          <span className="gradient-text">&lt;</span>
          <span className="text-dark-title">YZ Dev</span>
          <span className="gradient-text">/&gt;</span>
        </motion.a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 p-1 rounded-full glass">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href} className="relative">
                <button
                  onClick={() => scrollTo(link.href)}
                  className={`relative z-10 px-4 py-1.5 rounded-full font-medium text-sm transition-colors ${
                    isActive ? 'text-white' : 'text-dark-text hover:text-dark-title'
                  }`}
                >
                  {link.label}
                </button>
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-600 to-accent shadow-md shadow-primary-600/25"
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Controls */}
        <div className="flex items-center gap-2.5">
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            onClick={toggle}
            className="p-2.5 rounded-xl glass text-dark-text hover:text-dark-title transition-colors"
            aria-label="Toggle theme"
          >
            {dark ? <FiSun size={17} /> : <FiMoon size={17} />}
          </motion.button>

          <button
            className="md:hidden p-2.5 rounded-xl glass text-dark-text hover:text-dark-title"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="w-full mt-2 glass rounded-2xl md:hidden overflow-hidden pointer-events-auto shadow-xl"
          >
            <ul className="px-4 py-3 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.href;
                return (
                  <li key={link.href}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl font-medium text-sm transition-colors ${
                        isActive
                          ? 'bg-primary-600 text-white'
                          : 'text-dark-text hover:text-dark-title hover:bg-primary-500/10'
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
