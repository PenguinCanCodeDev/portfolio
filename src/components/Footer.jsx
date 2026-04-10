import { motion } from 'framer-motion';
import { Mail, Globe, MessageSquare, Terminal } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-24 px-6 md:px-12 bg-dark-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-slate-500">
        <div className="flex flex-col gap-4 text-center md:text-left">
          <div className="flex items-center gap-2 justify-center md:justify-start">
             <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center font-bold text-white">
                P
             </div>
             <span className="text-2xl font-black tracking-tighter text-white">
                Penguins Can Code
             </span>
          </div>
           <p className="text-sm max-w-xs leading-relaxed">
             Building the next generation of software with precision and purpose. Every line of code matters.
           </p>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-8 justify-center">
            <a href="https://github.com/penguinscancode" className="hover:text-white transition-colors"><Terminal className="w-6 h-6" /></a>
            <a href="mailto:contact@penguinscancode.io" className="hover:text-white transition-colors"><Mail className="w-6 h-6" /></a>
            <a href="#" className="hover:text-white transition-colors"><Globe className="w-6 h-6" /></a>
            <a href="#" className="hover:text-white transition-colors"><MessageSquare className="w-6 h-6" /></a>
          </div>
          <div className="flex flex-wrap gap-8 text-sm font-medium justify-center md:justify-end">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 text-center text-xs tracking-widest text-white/10 uppercase">
        © {currentYear} Penguins Can Code. All rights reserved. Built with precision.
      </div>
    </footer>
  );
}
