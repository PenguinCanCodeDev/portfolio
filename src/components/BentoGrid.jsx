import { motion } from 'framer-motion';
import { Brain, Smartphone, GraduationCap, QrCode, Utensils, Shield, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Waddle Network",
    description: "A mobile-first P2P file sharing solution enabling seamless connectivity and offline data exchange anywhere.",
    icon: <Smartphone className="w-6 h-6 text-accent-cyan" />,
    tags: ["Mobile", "P2P", "Vercel"],
    link: "https://waddle-waitlist-flax.vercel.app/",
    className: "md:col-span-2 md:row-span-2 h-[450px]"
  },
  {
    id: 2,
    title: "Medical AI Predictor",
    description: "Deep learning models for early pancreatic cancer detection, leveraging EfficientNet architectures to analyze medical signals.",
    icon: <Brain className="w-6 h-6 text-accent-purple" />,
    tags: ["Deep Learning", "Medical AI", "Python"],
    link: "https://github.com/PenguinCanCodeDev/pancreatic-cancer-prediction",
    className: "md:col-span-1 md:row-span-1 h-[250px]"
  },
  {
    id: 3,
    title: "Quantum GPA",
    description: "A specialized student tool for tracking and calculating CGPA with instant performance insights.",
    icon: <GraduationCap className="w-6 h-6 text-accent-blue" />,
    tags: ["Django", "Supabase", "Education"],
    link: "https://quantum-gpa.vercel.app/",
    className: "md:col-span-1 md:row-span-1 h-[250px]"
  },
  {
    id: 4,
    title: "QR Penguin",
    description: "A robust attendance platform using QR codes to automate tracking and reduce manual paperwork.",
    icon: <QrCode className="w-6 h-6 text-green-400" />,
    tags: ["Django", "QR Tech", "Reporting"],
    link: "http://qrpenguin.site/",
    className: "md:col-span-1 md:row-span-1 h-[250px]"
  },
  {
    id: 5,
    title: "Honey Pot System",
    description: "An active defense system that detects, logs, and isolates malicious traffic through strategic decoy deployment.",
    icon: <Shield className="w-6 h-6 text-red-400" />,
    tags: ["Bash", "Linux", "CyberSec"],
    link: "#",
    className: "md:col-span-1 md:row-span-1 h-[250px]"
  },
  {
    id: 6,
    title: "OZ Grills",
    description: "A premium digital storefront and menu showcase for a culinary brand, designed for seamless user interaction.",
    icon: <Utensils className="w-6 h-6 text-orange-400" />,
    tags: ["React", "Culinary", "UX Design"],
    link: "https://oz-grills.vercel.app/",
    className: "md:col-span-1 md:row-span-1 h-[250px]"
  }
];

export default function BentoGrid() {
  return (
    <section id="arsenal" className="py-24 px-6 md:px-12 max-w-7xl mx-auto space-y-12">
      <div className="space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-white/40 bg-clip-text text-transparent">
          The Arsenal
        </h2>
        <p className="text-slate-500 max-w-xl font-medium tracking-tight">
          A curated selection of high-impact projects built for performance, scale, and intelligence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <ProjectCard key={project.id} {...project} index={idx} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ title, description, icon, tags, className, index, link }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
      whileHover={{ y: -5, scale: 1.01 }}
      className={`glass-card group relative p-8 rounded-[40px] flex flex-col justify-between overflow-hidden cursor-pointer ${className}`}
      style={{ textDecoration: 'none' }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="space-y-6 relative z-10">
        <div className="flex items-center justify-between">
          <div className="p-3 bg-white/5 border border-white/10 rounded-2xl group-hover:border-accent-blue/40 transition-colors">
            {icon}
          </div>
          <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-white transition-all transform origin-bottom-left group-hover:scale-125" />
        </div>

        <div className="space-y-3">
          <h3 className="text-2xl font-bold text-white group-hover:text-accent-blue transition-colors">
            {title}
          </h3>
          <p className="text-slate-400 group-hover:text-white/80 transition-colors leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 relative z-10">
        {tags.map(tag => (
          <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white/40 group-hover:text-white/70 group-hover:bg-accent-blue/20 border border-white/10 group-hover:border-accent-blue/30 transition-all">
            {tag}
          </span>
        ))}
      </div>

      {/* Subtle Glow Trail */}
      <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-accent-blue/10 rounded-full blur-[80px] group-hover:bg-accent-blue/20 transition-all transition-duration-1000" />
    </motion.a>
  );
}
