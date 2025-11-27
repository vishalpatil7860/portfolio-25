import React from 'react';
import { RESUME_DATA } from '../constants';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="py-12 bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-8 transition-colors duration-300">Let's Build Something Intelligent</h2>
        
        <div className="flex gap-8 mb-8">
            <a href={RESUME_DATA.socials.github} className="text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                <Github size={24} />
            </a>
            <a href={RESUME_DATA.socials.linkedin} className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Linkedin size={24} />
            </a>
            <a href={RESUME_DATA.socials.twitter} className="text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                <Twitter size={24} />
            </a>
            <a href={`mailto:${RESUME_DATA.socials.email}`} className="text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                <Mail size={24} />
            </a>
        </div>
        
        <p className="text-slate-500 dark:text-slate-600 text-sm transition-colors duration-300">
            © {new Date().getFullYear()} {RESUME_DATA.name}. Powered by React, Gemini & Caffeine.
        </p>
      </div>
    </footer>
  );
};

export default Footer;