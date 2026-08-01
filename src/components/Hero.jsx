import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 px-6 overflow-hidden">
      {/* Dynamic Background Blurs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/10 rounded-full blur-[120px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-purple/5 rounded-full blur-[150px] -z-10 animate-pulse-slow" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl text-center space-y-10"
      >
          <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-8xl font-black tracking-tight leading-[0.9] text-white"
        >
          Building <span className="bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-purple bg-clip-text text-transparent">intelligent</span> systems that people actually use — in labs, on campus, and in their pockets.
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-2xl text-slate-400 font-medium leading-relaxed max-w-2xl mx-auto"
        >
          The mind behind <span className="text-white">Penguins Can Code</span>. Nine shipped products spanning mobile apps, deployed machine learning, and a university system adopted by real faculty.
        </motion.p>

        <motion.div variants={itemVariants}>
          <a 
            href="#arsenal"
            className="group relative inline-flex items-center justify-center px-10 py-5 font-bold text-white transition-all duration-200 bg-accent-blue/20 border border-accent-blue/50 rounded-full hover:bg-accent-blue/30 overflow-hidden focus:outline-none"
          >
            <span className="relative z-10">Explore the Work</span>
            <div className="absolute inset-0 w-full h-full bg-accent-blue/20 group-hover:scale-150 transition-transform duration-500 rounded-full blur-2xl" />
            
            {/* Pulsing Outer Glow */}
            <div className="absolute inset-0 rounded-full border-2 border-accent-blue/50 animate-[ping_3s_infinite]" />
          </a>
        </motion.div>
      </motion.div>
      
      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500"
      >
        <div className="w-1 h-12 bg-gradient-to-b from-accent-blue to-transparent rounded-full" />
      </motion.div>
    </section>
  );
}
