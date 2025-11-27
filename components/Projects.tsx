import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, Github, Code2, BarChart3, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = useMemo(() => {
    const techSet = new Set<string>();
    PROJECTS.forEach(project => {
      project.technologies.forEach(tech => techSet.add(tech));
    });
    return ['All', ...Array.from(techSet).sort()];
  }, []);

  const filteredProjects = PROJECTS.filter(project => 
    activeFilter === 'All' || project.technologies.includes(activeFilter)
  );

  return (
    <section id="projects" className="py-24 relative z-10">
        {/* Decorative elements */}
        <div className="absolute right-0 top-1/4 w-96 h-96 bg-violet-600/5 dark:bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-cyan-600/5 dark:bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
        >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4 transition-colors duration-300">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-600 dark:from-violet-400 dark:to-cyan-400">Deployments</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto transition-colors duration-300">
                A selection of high-performance data systems and ML applications built for scale.
            </p>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-16"
        >
            {filters.map((filter) => (
                <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all border duration-300 ${
                        activeFilter === filter 
                        ? 'bg-violet-600/10 dark:bg-violet-600/20 text-violet-700 dark:text-violet-300 border-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.3)]' 
                        : 'bg-white/50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                >
                    {filter}
                </button>
            ))}
        </motion.div>

        <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
                <motion.div
                    layout
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="group relative bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden hover:border-violet-500/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(139,92,246,0.15)] flex flex-col md:flex-row h-full md:h-80"
                >
                <div className="md:w-2/5 h-48 md:h-full relative overflow-hidden bg-slate-800">
                    <div className="absolute inset-0 bg-violet-900/10 dark:bg-violet-900/20 group-hover:bg-transparent transition-all duration-500 z-10" />
                    <img 
                        src={project.imageUrl} 
                        alt={project.title} 
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.onerror = null; // Prevent infinite loop
                            target.src = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800"; // Tech fallback
                        }}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                </div>
                
                <div className="p-8 flex-1 flex flex-col relative">
                    <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Code2 className="text-slate-300 dark:text-slate-700" size={100} strokeWidth={0.5} />
                    </div>

                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors z-10">
                    {project.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-1 leading-relaxed z-10">
                    {project.description}
                    </p>

                    {/* Metrics */}
                    {project.metrics && (
                    <div className="flex gap-6 mb-6 z-10">
                        {project.metrics.map((metric, i) => (
                        <div key={i} className="text-xs">
                            <div className="text-slate-500 uppercase font-bold tracking-wider text-[10px] mb-1 flex items-center gap-1">
                                {i === 0 ? <BarChart3 size={10} /> : <Clock size={10} />}
                                {metric.label}
                            </div>
                            <div className="text-cyan-600 dark:text-cyan-300 font-mono text-sm">{metric.value}</div>
                        </div>
                        ))}
                    </div>
                    )}

                    <div className="flex flex-wrap gap-2 mb-6 z-10">
                    {project.technologies.slice(0, 4).map(tech => (
                        <span key={tech} className="px-3 py-1 bg-slate-100 dark:bg-slate-800/80 text-violet-700 dark:text-violet-300 text-xs rounded-lg border border-slate-200 dark:border-slate-700/50">
                        {tech}
                        </span>
                    ))}
                     {project.technologies.length > 4 && (
                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 text-xs rounded-lg border border-slate-200 dark:border-slate-700/50">
                            +{project.technologies.length - 4}
                        </span>
                     )}
                    </div>

                    <div className="flex justify-start items-center gap-3 mt-auto z-10">
                        {project.githubUrl && (
                            <a 
                                href={project.githubUrl} 
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors text-sm font-bold shadow-md"
                            >
                                <Github size={18} /> View on GitHub
                            </a>
                        )}
                        {project.demoUrl && (
                            <a 
                                href={project.demoUrl} 
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800 rounded-lg hover:bg-cyan-50 dark:hover:bg-slate-700 transition-colors text-sm font-medium"
                            >
                                <ExternalLink size={18} /> Live Demo
                            </a>
                        )}
                    </div>
                </div>
                </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;