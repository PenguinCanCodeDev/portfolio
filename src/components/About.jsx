import { motion } from 'framer-motion';

const skills = [
  'React Native (Expo)',
  'Next.js',
  'React',
  'Django & DRF',
  'PostgreSQL',
  'Supabase',
  'TensorFlow / Keras',
  'Streamlit',
  'Paystack API',
  'Cloudinary',
  'Docker',
  'Tailwind CSS',
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-white/40 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-slate-400 leading-relaxed">
            I'm Imiefan — most people know me as <span className="text-white font-semibold">ID</span>. I'm a
            final-year Computer Science student at Benson Idahosa University, and the founder of{' '}
            <span className="text-white font-semibold">Penguins Can Code</span>, where I've shipped nine products
            across mobile, web, and machine learning.
          </p>
          <p className="text-slate-400 leading-relaxed">
            My work spans a peer-to-peer file-sharing app built from scratch, a GPA analytics platform used by 200+
            students, and a deep-learning model that detects pancreatic cancer from CT scans with zero false
            negatives. One of my systems, the L300/LSC companion app, was adopted by my university's faculty for
            their 2026/2027 leadership program.
          </p>
          <p className="text-slate-400 leading-relaxed">
            I care less about demos and more about things that actually get used — real students, real faculty,
            real numbers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="glass-card rounded-[32px] p-8"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6">Technical Arsenal</p>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300 hover:border-accent-blue/40 hover:text-white transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
