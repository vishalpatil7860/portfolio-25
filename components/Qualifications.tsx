import React from 'react';
import { EDUCATION, CERTIFICATIONS } from '../constants';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const Qualifications: React.FC = () => {
  return (
    <section id="qualifications" className="py-24 relative z-10 bg-slate-100/50 dark:bg-slate-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
        >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4 transition-colors duration-300">
            Education & <span className="text-violet-600 dark:text-violet-400">Certifications</span>
            </h2>
            <div className="h-1 w-20 bg-violet-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Education Column */}
            <div className="space-y-8">
                <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-violet-100 dark:bg-violet-900/30 rounded-xl text-violet-600 dark:text-violet-400">
                        <GraduationCap size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Education</h3>
                </div>

                {EDUCATION.map((edu, index) => (
                    <motion.div 
                        key={edu.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all duration-300"
                    >
                        <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                            <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100">{edu.degree}</h4>
                            <span className="text-sm font-mono text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20 px-3 py-1 rounded-full whitespace-nowrap">{edu.period}</span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 font-medium mb-4">{edu.institution}</p>
                        
                        <div>
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                                <BookOpen size={12} /> Coursework
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {edu.coursework.map((course, i) => (
                                    <span key={i} className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 rounded-md border border-slate-200 dark:border-slate-700/50">
                                        {course}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Certifications Column */}
            <div className="space-y-8">
                <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl text-cyan-600 dark:text-cyan-400">
                        <Award size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Certifications</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {CERTIFICATIONS.map((cert, index) => (
                        <motion.div 
                            key={cert.id}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1 shadow-sm"
                        >
                            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-2 line-clamp-2 min-h-[40px]">{cert.name}</h4>
                            <div className="flex justify-between items-end text-xs">
                                <span className="text-slate-500 dark:text-slate-400">{cert.issuer}</span>
                                <span className="text-cyan-600 dark:text-cyan-400 font-mono bg-cyan-50 dark:bg-cyan-900/20 px-2 py-0.5 rounded">{cert.date}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Qualifications;