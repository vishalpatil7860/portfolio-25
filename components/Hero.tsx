import React, { useState, useEffect } from 'react';
import { ChevronDown, Database, Brain, Network, Cpu } from 'lucide-react';
import { RESUME_DATA } from '../constants';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const TypewriterText: React.FC<{ texts: string[] }> = ({ texts }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor
  useEffect(() => {
    const timeout2 = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  // Typing logic
  useEffect(() => {
    if (subIndex === texts[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 1500); // Wait before deleting
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 75 : 150);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, texts]);

  return (
    <span className="font-mono text-cyan-600 dark:text-cyan-400">
      {texts[index].substring(0, subIndex)}
      <span className={`${blink ? "opacity-100" : "opacity-0"}`}>|</span>
    </span>
  );
};

const TiltCard: React.FC<{ src: string }> = ({ src }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXVal = e.clientX - rect.left;
        const mouseYVal = e.clientY - rect.top;
        const xPct = mouseXVal / width - 0.5;
        const yPct = mouseYVal / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl cursor-pointer"
        >
             {/* Glowing border/backlight */}
            <div 
                className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-violet-500 rounded-3xl blur-lg opacity-40 animate-pulse" 
                style={{ transform: "translateZ(-20px)" }}
            />
            
            <div 
                className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-white/20 dark:border-slate-700 shadow-2xl bg-slate-900"
                style={{ transform: "translateZ(20px)" }}
            >
                <img src={src} alt="Profile" className="w-full h-full object-cover object-top" />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-60"></div>
                
                {/* Tech overlay decorative elements */}
                <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-mono opacity-80 flex justify-between">
                    <span>ID: VP-7860</span>
                    <span className="animate-pulse text-cyan-400">ONLINE</span>
                </div>
            </div>
        </motion.div>
    );
};


const Hero: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden perspective-1000">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-cyan-500/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] md:w-[400px] md:h-[400px] bg-violet-500/10 rounded-full blur-[60px] md:blur-[100px] pointer-events-none mix-blend-screen" />

      <div className="z-10 w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Left Column: Text */}
        <div className="flex-1 text-center lg:text-left pt-10 lg:pt-0">
            {/* Floating Icons */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex justify-center lg:justify-start gap-4 md:gap-6 mb-8"
            >
                {/* Database - Floating Animation */}
                <motion.div 
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="relative group"
                >
                    <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full group-hover:bg-cyan-500/40 transition-all duration-500"></div>
                    <span className="relative block p-3 bg-white/50 dark:bg-slate-900/50 rounded-xl text-cyan-600 dark:text-cyan-400 border border-cyan-500/30 backdrop-blur-md shadow-lg shadow-cyan-500/10">
                        <Database size={24} strokeWidth={1.5} />
                    </span>
                </motion.div>

                {/* Brain - Pulse Animation */}
                <motion.div 
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="relative group"
                >
                    <div className="absolute inset-0 bg-violet-500/20 blur-xl rounded-full group-hover:bg-violet-500/40 transition-all duration-500"></div>
                    <span className="relative block p-3 bg-white/50 dark:bg-slate-900/50 rounded-xl text-violet-600 dark:text-violet-400 border border-violet-500/30 backdrop-blur-md shadow-lg shadow-violet-500/10">
                        <Brain size={24} strokeWidth={1.5} />
                    </span>
                </motion.div>

                {/* Network - Gentle Rotate/Wobble Animation */}
                <motion.div 
                    animate={{ rotate: [-5, 5, -5] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="relative group"
                >
                    <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full group-hover:bg-emerald-500/40 transition-all duration-500"></div>
                    <span className="relative block p-3 bg-white/50 dark:bg-slate-900/50 rounded-xl text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 backdrop-blur-md shadow-lg shadow-emerald-500/10">
                        <Network size={24} strokeWidth={1.5} />
                    </span>
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="mb-4"
            >
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-cyan-700 to-slate-900 dark:from-slate-100 dark:via-cyan-100 dark:to-slate-100 mb-2 tracking-tight filter drop-shadow-lg">
                    {RESUME_DATA.name}
                </h1>
            </motion.div>

            <motion.h2 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl md:text-3xl lg:text-4xl text-slate-700 dark:text-slate-300 mb-6 font-light h-[32px] md:h-[40px] flex justify-center lg:justify-start gap-2 items-center"
            >
                <span>I am a</span>
                <TypewriterText texts={RESUME_DATA.roles || [RESUME_DATA.title]} />
            </motion.h2>

            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-slate-600 dark:text-slate-400 text-base md:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed px-2 md:px-0"
            >
            {RESUME_DATA.about}
            </motion.p>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 md:gap-6"
            >
                <a 
                    href="#projects" 
                    onClick={(e) => handleNavClick(e, 'projects')}
                    className="group relative px-8 py-3.5 rounded-full bg-cyan-600/10 hover:bg-cyan-600/20 text-cyan-700 dark:text-cyan-300 font-medium transition-all border border-cyan-500/50 hover:border-cyan-400 overflow-hidden cursor-pointer"
                >
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
                    <span className="flex items-center gap-2 justify-center">
                        <Cpu size={20} />
                        View Projects
                    </span>
                </a>
                <a 
                    href="#contact" 
                    onClick={(e) => handleNavClick(e, 'contact')}
                    className="px-8 py-3.5 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 font-medium transition-all hover:shadow-lg hover:shadow-purple-500/20 cursor-pointer flex justify-center items-center"
                >
                    Contact Me
                </a>
            </motion.div>
        </div>

        {/* Right Column: 3D Profile Image */}
        <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex-1 flex justify-center lg:justify-center items-center relative"
        >
             {RESUME_DATA.avatarUrl && <TiltCard src={RESUME_DATA.avatarUrl} />}
        </motion.div>

      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-400 dark:text-slate-500"
      >
        <ChevronDown size={28} md:size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;