import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-dark-950/20 border-b border-white/5"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-accent-blue rounded-lg flex items-center justify-center font-bold text-white">
          P
        </div>
        <span className="text-xl font-bold tracking-tighter text-white">
          Penguins Can Code
        </span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
        <a href="#arsenal" className="hover:text-white transition-colors">The Arsenal</a>
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#vision" className="hover:text-white transition-colors">The Vision</a>
        <a href="mailto:penguinscancode@gmail.com" className="px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors text-white">
          Contact
        </a>
      </div>
    </motion.nav>
  );
}
