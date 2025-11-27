import React, { useEffect, useState, useRef } from 'react';
import { PROJECTS, CERTIFICATIONS, SKILLS } from '../constants';
import { motion, useInView } from 'framer-motion';
import { Award, Code2, Briefcase, Cpu } from 'lucide-react';

const Counter: React.FC<{ value: number; duration?: number }> = ({ value, duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / (duration * 1000), 1);

      setCount(Math.floor(percentage * value));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value); // Ensure final value is exact
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration, isInView]);

  return <span ref={ref}>{count}</span>;
};

const Stats: React.FC = () => {
  // Calculated metrics
  const yearsExp = 4; // Based on "over 4 years" in summary
  const projectCount = PROJECTS.length;
  const certCount = CERTIFICATIONS.length;
  const skillCount = SKILLS.reduce((acc, cat) => acc + cat.skills.length, 0);

  const stats = [
    {
      label: "Years Experience",
      value: yearsExp,
      suffix: "+",
      icon: Briefcase,
      color: "text-cyan-500",
      bg: "bg-cyan-500/10 dark:bg-cyan-500/20",
      border: "hover:border-cyan-500/50"
    },
    {
      label: "Projects Delivered",
      value: projectCount,
      suffix: "+",
      icon: Code2,
      color: "text-violet-500",
      bg: "bg-violet-500/10 dark:bg-violet-500/20",
      border: "hover:border-violet-500/50"
    },
    {
      label: "Certifications",
      value: certCount,
      suffix: "",
      icon: Award,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10 dark:bg-emerald-500/20",
      border: "hover:border-emerald-500/50"
    },
    {
      label: "Tech Stack Skills",
      value: skillCount,
      suffix: "+",
      icon: Cpu,
      color: "text-blue-500",
      bg: "bg-blue-500/10 dark:bg-blue-500/20",
      border: "hover:border-blue-500/50"
    }
  ];

  return (
    <section className="py-10 relative z-20 -mt-8 mb-8">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`group bg-white/70 dark:bg-slate-900/70 backdrop-blur-md p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-1 ${stat.border}`}
            >
              <div className={`mb-3 p-3 rounded-full ${stat.bg} ${stat.color} transition-transform group-hover:scale-110 duration-300`}>
                <stat.icon size={24} />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-1 font-mono">
                <Counter value={stat.value} />
                {stat.suffix}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
