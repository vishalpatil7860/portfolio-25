import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { SKILLS } from '../constants';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
    
  // Transform data for Radar Chart (Overview)
  const radarData = SKILLS.map(cat => {
    const avg = cat.skills.reduce((acc, curr) => acc + curr.level, 0) / cat.skills.length;
    return { subject: cat.name, A: avg, fullMark: 100 };
  });

  return (
    <section id="skills" className="py-24 relative z-10 bg-slate-50/50 dark:bg-slate-900/30 backdrop-blur-sm border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-800 dark:text-slate-100">
            Technical <span className="text-cyan-600 dark:text-cyan-400">Stack</span>
            </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Radar Chart for High Level Overview */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-[350px] md:h-[450px] w-full bg-white/50 dark:bg-slate-900/50 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl relative overflow-hidden transition-colors duration-300"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[50px]"></div>
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-violet-500/10 blur-[50px]"></div>

            <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300 text-center mb-6">Expertise Distribution</h3>
            <ResponsiveContainer width="100%" height="90%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="currentColor" className="text-slate-300 dark:text-slate-700" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'currentColor', fontSize: 13, fontWeight: 500 }} className="text-slate-600 dark:text-slate-400" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Skill Level"
                  dataKey="A"
                  stroke="#06b6d4"
                  strokeWidth={3}
                  fill="#06b6d4"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Detailed Skill Bars */}
          <div className="space-y-10">
            {SKILLS.map((category, idx) => (
              <motion.div 
                key={category.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.6 }}
              >
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-5 flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${idx === 0 ? 'bg-cyan-500 dark:bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]' : idx === 1 ? 'bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.8)]' : 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]'}`}></div>
                    {category.name}
                </h3>
                <div className="space-y-4 pl-2 border-l border-slate-200 dark:border-slate-800 transition-colors duration-300">
                    {category.skills.map(skill => (
                        <div key={skill.name} className="pl-4">
                            <div className="flex justify-between text-sm mb-2 text-slate-600 dark:text-slate-400 font-medium">
                                <span>{skill.name}</span>
                                <span className="text-slate-500 font-mono">{skill.level}%</span>
                            </div>
                            <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden transition-colors duration-300">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: "circOut" }}
                                    className={`h-full rounded-full bg-gradient-to-r ${idx === 0 ? 'from-cyan-600 to-cyan-400' : idx === 1 ? 'from-violet-600 to-violet-400' : 'from-emerald-600 to-emerald-400'}`}
                                />
                            </div>
                        </div>
                    ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;