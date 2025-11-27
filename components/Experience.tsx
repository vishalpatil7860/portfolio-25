import React, { useRef } from 'react';
import { EXPERIENCE } from '../constants';
import { Briefcase, GitCommit } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';

const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress relative to the container
  // Offset adjusted to start growing when container hits 80% of view, and finish when bottom hits 80%
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 80%"]
  });

  // Create a smooth spring animation for the line growth
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="mb-20 text-center"
        >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4 transition-colors duration-300">
              Career <span className="text-emerald-500 dark:text-emerald-400">Trajectory</span>
            </h2>
            <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <div ref={containerRef} className="relative">
          {/* Static Background Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 md:w-1 bg-slate-200 dark:bg-slate-800 md:-translate-x-1/2 rounded-full transition-colors duration-300" />
          
          {/* Animated Growing Line */}
          <motion.div 
            style={{ scaleY }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 md:w-1 bg-gradient-to-b from-cyan-500 via-emerald-500 to-cyan-500 md:-translate-x-1/2 rounded-full origin-top z-0" 
          />

          <div className="space-y-16">
            {EXPERIENCE.map((exp, index) => (
              <div 
                key={exp.id}
                className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Node on the line */}
                <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.4, type: "spring" }}
                    className="absolute left-4 md:left-1/2 -translate-x-[13px] md:-translate-x-[11px] w-7 h-7 rounded-full bg-white dark:bg-slate-900 border-4 border-emerald-400 z-10 flex items-center justify-center shadow-[0_0_15px_rgba(52,211,153,0.5)] transition-colors duration-300"
                >
                    <div className="w-2 h-2 bg-emerald-500 dark:bg-emerald-100 rounded-full" />
                </motion.div>

                {/* Spacer for layout balance */}
                <div className="flex-1 md:w-1/2" />
                
                {/* Content Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.6, type: "spring", bounce: 0.3, delay: 0.1 }}
                  className="flex-1 md:w-1/2 ml-12 md:ml-0"
                >
                  <div className="group bg-white/60 dark:bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-200 dark:border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] hover:-translate-y-1 relative">
                      
                      {/* Connection Line (Mobile only) */}
                      {/* Line is at left-4 (16px). Card ml-12 (48px). Gap is 32px. We want connector to span this. */}
                      <div className="md:hidden absolute top-3.5 -left-12 w-12 h-[2px] bg-slate-200 dark:bg-slate-700 group-hover:bg-emerald-500/50 transition-colors duration-300" />

                      <div className="flex flex-col mb-4">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">{exp.role}</h3>
                            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs rounded-full border border-slate-200 dark:border-slate-700 font-mono transition-colors duration-300 whitespace-nowrap">
                                {exp.period}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-medium mb-1 mt-1">
                              <Briefcase size={16} />
                              <span>{exp.company}</span>
                          </div>
                      </div>
                      
                      <ul className="space-y-3">
                          {exp.description.map((item, i) => (
                              <li key={i} className="text-slate-600 dark:text-slate-400 text-sm flex gap-3 items-start transition-colors duration-300">
                                  <GitCommit size={16} className="mt-1 flex-shrink-0 text-emerald-500/70" />
                                  <span className="leading-relaxed">{item}</span>
                              </li>
                          ))}
                      </ul>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;