import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiStar, FiMessageSquare, FiArrowUpRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import RevealOnScroll from '../ui/RevealOnScroll';
import SectionHeading from '../ui/SectionHeading';
import api, { resolveImageUrl } from '../../utils/api';

const CATEGORIES = ['All', 'Web App', 'API', 'ML/AI', 'Mobile App', 'Other'];

function ProjectCard({ project, index }) {
  const navigate = useNavigate();
  const approvedReviews = project.reviews?.filter((r) => r.isApproved) || [];
  const avgRating = approvedReviews.length
    ? (approvedReviews.reduce((a, r) => a + r.rating, 0) / approvedReviews.length).toFixed(1)
    : null;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -6 }}
      className="glass spotlight-card rounded-2xl overflow-hidden border border-dark-border hover:border-primary-500/40 transition-all group flex flex-col"
    >
      {/* Image (clickable to details) */}
      <div
        onClick={() => navigate(`/project/${project._id}`)}
        className="relative overflow-hidden h-48 cursor-pointer"
      >
        <img
          src={resolveImageUrl(project.images?.[0]) || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800'}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent" />
        {project.featured && (
          <span className="absolute top-3 left-3 text-xs font-mono px-2.5 py-1 bg-gradient-to-r from-primary-600 to-accent text-white rounded-full shadow-md">
            ⭐ Featured
          </span>
        )}
        <span className="absolute top-3 right-3 text-xs font-mono px-2.5 py-1 glass text-dark-title rounded-full">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 flex-1 flex flex-col">
        <button
          type="button"
          onClick={() => navigate(`/project/${project._id}`)}
          className="text-left"
        >
          <h3 className="font-display font-bold text-dark-title text-lg mb-2 group-hover:text-primary-500 transition-colors flex items-center justify-between gap-2">
            <span className="truncate">{project.title}</span>
            <FiArrowUpRight size={18} className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
          </h3>
        </button>

        <p className="text-dark-text text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
          {project.shortDescription || project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack?.slice(0, 4).map((t) => (
            <span
              key={t}
              className="text-xs px-2.5 py-0.5 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full font-mono"
            >
              {t}
            </span>
          ))}
          {project.techStack?.length > 4 && (
            <span className="text-xs px-2.5 py-0.5 bg-dark-border text-dark-text rounded-full font-mono">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-dark-border">
          <div className="flex items-center gap-3">
            {project.sourceCodeLink && (
              <a
                href={project.sourceCodeLink}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-lg text-dark-text hover:text-dark-title hover:bg-primary-500/10 transition-colors"
                title="Source code"
              >
                <FiGithub size={17} />
              </a>
            )}
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-lg text-dark-text hover:text-primary-500 hover:bg-primary-500/10 transition-colors"
                title="Live demo"
              >
                <FiExternalLink size={17} />
              </a>
            )}
            <button
              onClick={() => navigate(`/project/${project._id}`)}
              className="flex items-center gap-1.5 text-dark-text hover:text-primary-500 transition-colors text-xs font-mono"
            >
              <FiMessageSquare size={14} />
              <span>{approvedReviews.length}</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {avgRating && (
              <div className="flex items-center gap-1 text-yellow-400 text-sm">
                <FiStar size={14} className="fill-yellow-400" />
                <span className="font-mono text-xs">{avgRating}</span>
              </div>
            )}
            <button
              onClick={() => navigate(`/project/${project._id}`)}
              className="text-xs font-mono text-primary-600 dark:text-primary-400 hover:underline"
            >
              Details →
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    api.get('/projects')
      .then(({ data }) => setProjects(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const visibleCategories = CATEGORIES.filter(
    (cat) => cat === 'All' || projects.some((p) => p.category === cat)
  );
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-10">
      <div className="w-full">
        <SectionHeading
          eyebrow="// portfolio"
          title="My Projects"
          subtitle="A selection of things I've built — click any project to read more and leave a review."
        />

        <RevealOnScroll>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {visibleCategories.map((cat) => {
              const isSelected = filter === cat;
              const count = cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    isSelected ? 'text-white' : 'glass text-dark-text hover:text-dark-title'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectFilter"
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

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="glass rounded-2xl h-96 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-dark-text italic">No projects found in this category.</p>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project, i) => (
                <ProjectCard key={project._id} project={project} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
