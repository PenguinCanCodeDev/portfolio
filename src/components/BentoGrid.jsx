import { motion } from 'framer-motion';
import {
  Brain,
  Trophy,
  Smartphone,
  Keyboard,
  Clapperboard,
  GraduationCap,
  QrCode,
  Briefcase,
  Megaphone,
  ArrowUpRight,
  WifiOff,
} from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Pancreatic Cancer Detection',
    role: 'Solo project',
    description:
      'Deep-learning system that analyzes CT scans for signs of pancreatic cancer, using MobileNetV2 transfer learning and deployed as a live Streamlit app. Final-year BSc project.',
    icon: <Brain className="w-6 h-6 text-accent-purple" />,
    tags: ['TensorFlow', 'MobileNetV2', 'Streamlit'],
    stat: { value: '94.66%', label: 'accuracy · AUC 1.00 · 0 false negatives' },
    link: 'https://github.com/PenguinCanCodeDev/pancreatic-cancer-prediction',
    className: 'md:col-span-2 md:row-span-2 h-[450px]',
  },
  {
    id: 2,
    title: 'Waddle',
    role: 'Founder',
    description:
      'Peer-to-peer messaging and file-sharing app. Pairs devices directly over the local network by IP, no internet or server required, with unlimited file and folder sharing.',
    icon: <Smartphone className="w-6 h-6 text-accent-cyan" />,
    tags: ['React Native', 'Expo', 'P2P'],
    link: 'https://waddle-pcc.vercel.app/',
    className: 'h-[250px]',
  },
  {
    id: 3,
    title: 'AptenByte',
    role: 'Founder',
    description:
      'AI-assisted Android keyboard with tone rewriting and smart replies, backed by a multi-provider AI fallback chain. Early beta.',
    icon: <Keyboard className="w-6 h-6 text-accent-blue" />,
    tags: ['Android', 'AI Keyboard', 'Beta'],
    stat: { value: '27', label: 'AI requests served, 17 APK downloads' },
    link: 'https://aptenbyte.vercel.app/dashboard',
    className: 'h-[250px]',
  },
  {
    id: 4,
    title: 'BIU Hall of Fame',
    role: 'Founder',
    description:
      "A digital legacy archive honoring Benson Idahosa University's founders, staff, alumni, and students, with a full nomination and review workflow.",
    icon: <Trophy className="w-6 h-6 text-amber-400" />,
    tags: ['Django', 'DRF', 'Cloudinary'],
    stat: { value: '8', label: 'honorees archived' },
    link: 'https://biu-hall-of-fame.vercel.app/',
    className: 'md:col-span-2 md:row-span-2 h-[450px]',
  },
  {
    id: 5,
    title: 'Vouch',
    role: 'Founder',
    description:
      "A movie and series recommendation app with one rule: no ratings, no reviews. You vouch for a title or you don't, with a Top Tier capped at 15 picks.",
    icon: <Clapperboard className="w-6 h-6 text-rose-400" />,
    tags: ['Next.js', 'Supabase', 'TMDB'],
    stat: { value: '32', label: 'users, 19% keep a public shelf' },
    link: 'https://vouch-beta-lovat.vercel.app/',
    className: 'h-[250px]',
  },
  {
    id: 6,
    title: 'QuantumGPA',
    role: 'Founder',
    description:
      'GPA tracking and simulation platform for university students — What-If projections, department rankings, and risk alerts before exams happen.',
    icon: <GraduationCap className="w-6 h-6 text-green-400" />,
    tags: ['Django', 'Supabase', 'Postgres'],
    stat: { value: '203', label: 'registered users' },
    link: 'https://quantum-gpa.vercel.app/',
    className: 'h-[250px]',
  },
  {
    id: 7,
    title: 'QR Penguin',
    role: 'Founder',
    description:
      'QR/barcode-based attendance system for universities — students track per-course attendance automatically, lecturers get a live class dashboard.',
    icon: <QrCode className="w-6 h-6 text-sky-400" />,
    tags: ['Django', 'QR Codes', 'Attendance'],
    link: 'https://qrpenguin.site/',
    offline: true,
    className: 'h-[250px]',
  },
  {
    id: 8,
    title: 'Freelancai',
    role: 'Co-Founder',
    description:
      'A task marketplace where students monetize their skills — real-time chat per task, Paystack payments, ratings, and profiles. Built, beta stage.',
    icon: <Briefcase className="w-6 h-6 text-orange-400" />,
    tags: ['Django', 'Channels', 'Paystack'],
    link: 'https://freelancai.vercel.app/',
    className: 'h-[250px]',
  },
  {
    id: 9,
    title: 'LSC / L300',
    role: 'Team lead & backend',
    description:
      'Companion app for BIU\'s Leadership 300 program, keeping every "L300 Champion" updated on sessions and announcements. Adopted by faculty for 2026/2027.',
    icon: <Megaphone className="w-6 h-6 text-indigo-400" />,
    tags: ['Django', 'Faculty-adopted'],
    offline: true,
    className: 'h-[250px]',
  },
];

export default function BentoGrid() {
  return (
    <section id="arsenal" className="py-24 px-6 md:px-12 max-w-7xl mx-auto space-y-12">
      <div className="space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-white/40 bg-clip-text text-transparent">
          The Arsenal
        </h2>
        <p className="text-slate-500 max-w-xl font-medium tracking-tight">
          Nine real, shipped products — spanning mobile, web, and machine learning — with the actual numbers behind
          them.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 [grid-auto-flow:dense]">
        {projects.map((project, idx) => (
          <ProjectCard key={project.id} {...project} index={idx} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ title, role, description, icon, tags, className, index, link, stat, offline }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.8, ease: 'easeOut' }}
      whileHover={{ y: -5, scale: 1.01 }}
      className={`glass-card group relative p-8 rounded-[40px] flex flex-col justify-between overflow-hidden cursor-pointer ${className}`}
      style={{ textDecoration: 'none' }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="space-y-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="p-3 bg-white/5 border border-white/10 rounded-2xl group-hover:border-accent-blue/40 transition-colors">
            {icon}
          </div>
          <div className="flex items-center gap-2">
            {offline && (
              <span className="flex items-center gap-1 px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-white/40">
                <WifiOff className="w-3 h-3" /> Offline
              </span>
            )}
            <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-white transition-all transform origin-bottom-left group-hover:scale-125" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-2xl font-bold text-white group-hover:text-accent-blue transition-colors">
              {title}
            </h3>
            <span className="text-[10px] font-bold uppercase tracking-wider text-accent-cyan/80">{role}</span>
          </div>
          <p className="text-slate-400 group-hover:text-white/80 transition-colors leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        {stat && (
          <div className="pt-2">
            <div className="text-2xl font-black text-white">{stat.value}</div>
            <div className="text-xs text-slate-500">{stat.label}</div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 relative z-10 pt-6">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white/40 group-hover:text-white/70 group-hover:bg-accent-blue/20 border border-white/10 group-hover:border-accent-blue/30 transition-all"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Subtle Glow Trail */}
      <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-accent-blue/10 rounded-full blur-[80px] group-hover:bg-accent-blue/20 transition-all transition-duration-1000" />
    </motion.a>
  );
}
