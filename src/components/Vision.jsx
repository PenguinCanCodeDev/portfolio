import { motion } from 'framer-motion';

export default function Vision() {
  return (
    <section id="vision" className="py-32 px-6 md:px-12 bg-white/5 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, ease: "easeOut" }}
           className="md:w-1/2 space-y-12"
        >
          <div className="space-y-4">
            <h2 className="text-4xl md:text-7xl font-black text-white leading-tight uppercase tracking-tighter">
              Relentless <br/> Execution. <br/> Compounding <br/> <span className="bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-purple bg-clip-text text-transparent">Growth.</span>
            </h2>
            <div className="w-24 h-1 bg-accent-blue rounded-full" />
          </div>

          <p className="text-xl md:text-3xl text-slate-400 font-medium leading-relaxed max-w-xl">
            Success is the result of <span className="text-white">strategic execution</span> and an unwavering commitment to shipping software <span className="text-white">real people rely on</span> — not just things that demo well.
          </p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1.2 }}
           className="md:w-1/2 p-12 glass-card rounded-[60px] border border-white/10 relative"
        >
          <div className="absolute top-0 right-0 p-8 text-white/10 font-black text-6xl select-none">
            01
          </div>
          
          <div className="space-y-8 relative z-10">
            <p className="text-lg md:text-2xl text-slate-300 leading-relaxed font-light">
              From a CT-scan classifier with zero false negatives to a leadership app adopted by faculty, the
              mission stays the same: ship things that work, not just things that demo well.
            </p>

            <div className="pt-8 border-t border-white/10">
              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 bg-accent-blue rounded-2xl flex items-center justify-center font-bold">
                  P
                </div>
                <div>
                  <div className="font-bold">Penguins Can Code</div>
                  <div className="text-sm text-slate-500">9 products shipped, 1 studio</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
