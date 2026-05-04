/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Cpu, 
  Bot, 
  Settings, 
  Code2, 
  Mail, 
  Phone, 
  Linkedin, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  Droplets,
  Lightbulb,
  Trash2,
  Stethoscope,
  ShieldCheck,
  BookOpen,
  Trophy,
  CircuitBoard,
  Terminal,
  Zap
} from 'lucide-react';

// --- Types ---
interface Project {
  title: string;
  description: string;
  tech: string[];
  impact: string;
  icon: React.ReactNode;
  imageUrl?: string;
}

interface Skill {
  name: string;
  icon: React.ReactNode;
  category: 'Hardware' | 'Software' | 'Interdisciplinary';
}

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Experience {
  role: string;
  company: string;
  description: string;
  type: 'Work' | 'Club';
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    title: "Smart Helmet",
    description: "IoT-enabled safety system for industrial workers and riders.",
    tech: ["IoT", "Arduino", "Fall Detection", "Sensors"],
    impact: "Enhanced worker safety through real-time accident reporting.",
    icon: <ShieldCheck className="w-8 h-8 text-brand-accent" />,
    imageUrl: "https://i.postimg.cc/7PTRb9Zz/helmrt.jpg"
  },
  {
    title: "Smart Irrigation System",
    description: "Automated water control system based on soil moisture levels.",
    tech: ["Embedded Systems", "Soil Sensors", "Water Pumps"],
    impact: "Optimized water usage and increased agricultural efficiency.",
    icon: <Droplets className="w-8 h-8 text-brand-accent" />
  },
  {
    title: "Prosthetic Limb Case Study",
    description: "Research-based study on biomechanics and controlled motion.",
    tech: ["Biomechanics", "Simulation", "Myoelectric Control"],
    impact: "Foundational research for affordable robotic prosthetics.",
    icon: <Stethoscope className="w-8 h-8 text-brand-accent" />
  },
  {
    title: "Smart Waste Management",
    description: "Real-time bin monitoring for optimized urban collection.",
    tech: ["IoT", "Ultrasonic Sensors", "Cloud Dashboard"],
    impact: "Reduced operational costs for smart city infrastructure.",
    icon: <Trash2 className="w-8 h-8 text-brand-accent" />
  },
  {
    title: "Smart Street Light System",
    description: "Energy-efficient automation using LDR and motion sensors.",
    tech: ["Automation", "LDR Sensors", "Energy Management"],
    impact: "Up to 40% energy savings in public lighting systems.",
    icon: <Lightbulb className="w-8 h-8 text-brand-accent" />
  }
];

const SKILLS: Skill[] = [
  { name: "IoT System Design", icon: <Cpu />, category: 'Hardware' },
  { name: "Robotics & Automation", icon: <Bot />, category: 'Hardware' },
  { name: "Arduino/MCU Dev", icon: <Settings />, category: 'Hardware' },
  { name: "Embedded Systems", icon: <CircuitBoard />, category: 'Hardware' },
  { name: "Circuit Design", icon: <Zap />, category: 'Hardware' },
  { name: "PCB Design Basics", icon: <Terminal />, category: 'Hardware' },
  { name: "C / C++ / Python", icon: <Code2 />, category: 'Software' },
  { name: "STEM Education", icon: <BookOpen />, category: 'Interdisciplinary' },
  { name: "Technical Training", icon: <Trophy />, category: 'Interdisciplinary' },
];

const SERVICES: Service[] = [
  {
    title: "STEM Teaching & Training",
    description: "Hands-on education in robotics, IoT, and electronics with project-based learning methodologies.",
    icon: <BookOpen className="w-10 h-10 text-brand-secondary" />
  },
  {
    title: "Electronics Consultation",
    description: "Expert support in circuit design, IoT troubleshooting, and embedded system optimization.",
    icon: <Cpu className="w-10 h-10 text-brand-secondary" />
  }
];

const EXPERIENCES: Experience[] = [
  {
    role: "STEM Teacher",
    company: "Nepatronix",
    description: "Delivering hands-on STEM education focused on electronics and robotics innovation.",
    type: 'Work'
  },
  {
    role: "Robotics Club Member",
    company: "Cosmos College",
    description: "Active collaboration on technical innovation projects and robotics development.",
    type: 'Club'
  }
];

// --- Components ---

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-display font-bold text-glow text-brand-accent mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-gray-400 max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen circuit-bg relative overflow-x-hidden">
      {/* Background Orbs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-secondary/10 rounded-full blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-bg/80 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-display font-bold flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-brand-accent rounded flex items-center justify-center neon-glow">
              <Cpu className="w-5 h-5 text-brand-bg" />
            </div>
            <span className="hidden sm:inline">SEEMA GHIMIRE</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-gray-400 hover:text-brand-accent transition-colors"
                id={`nav-${item.toLowerCase()}`}
              >
                {item}
              </a>
            ))}
            <a 
              href="#contact" 
              className="px-5 py-2 bg-brand-accent/10 border border-brand-accent/50 text-brand-accent rounded-full hover:bg-brand-accent hover:text-brand-bg transition-all duration-300 font-bold"
            >
              HIRE ME
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-brand-bg border-b border-white/10 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="relative z-10 pt-20">
        {/* --- Hero Section --- */}
        <section className="min-h-[90vh] flex items-center px-6" id="home">
          <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-8 items-stretch pt-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-4 glass-card p-10 flex flex-col items-center text-center shadow-2xl shadow-cyan-900/10 border-cyan-500/10"
            >
              <div className="relative mb-8 group">
                <div className="w-40 h-40 rounded-full border-2 border-brand-accent p-1 shadow-[0_0_25px_rgba(0,242,255,0.3)] group-hover:shadow-[0_0_40px_rgba(0,242,255,0.5)] transition-all">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-brand-accent/20 to-brand-secondary/20 overflow-hidden neon-border">
                    <img 
                      src="https://i.postimg.cc/tX0L6LxG/image.jpg" 
                      alt="Seema Ghimire"
                      className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand-neon-green border-4 border-brand-bg rounded-full shadow-[0_0_10px_#39FF14]" />
              </div>
              <h1 className="text-4xl font-display font-extrabold text-white tracking-tight mb-2">Seema Ghimire</h1>
              <p className="text-brand-accent font-medium text-sm mb-6 uppercase tracking-widest">Electronics & Communication Engineer</p>
              <p className="text-gray-400 text-sm leading-relaxed px-4 mb-8 italic">“Building intelligent systems that connect hardware with smart automation.”</p>
              
              <div className="w-full space-y-4 mb-10 text-left">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <h3 className="text-[10px] uppercase tracking-widest text-brand-accent mb-2 font-bold">Primary Focus</h3>
                  <p className="text-xs leading-relaxed text-gray-300">Specializing in IoT, Robotics, and Embedded Systems. Driven by real-world problem solving through smart hardware automation.</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <a href="#projects" className="flex-1 bg-brand-accent hover:bg-brand-accent/80 text-brand-bg text-xs font-bold py-4 rounded-xl transition-all shadow-lg shadow-cyan-900/40 text-center">View Projects</a>
                <a href="#contact" className="flex-1 border border-brand-accent/50 text-brand-accent text-xs font-bold py-4 rounded-xl hover:bg-brand-accent/10 transition-all text-center">Contact Me</a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {/* Quick Summary Card */}
              <div className="md:col-span-2 glass-card p-10 flex flex-col justify-center relative overflow-hidden bg-gradient-to-br from-brand-card/80 to-brand-accent/5">
                <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-brand-accent opacity-50">ST-01 // CORE_MODULE</div>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                  Innovating the gap between <span className="text-brand-accent text-glow">Hardware</span> and <span className="text-brand-secondary text-glow">Intelligence.</span>
                </h2>
                <div className="flex items-center gap-12 text-sm">
                  <div>
                    <p className="text-brand-accent font-bold mb-1">5+</p>
                    <p className="text-gray-500 uppercase tracking-tighter text-[10px]">Smart Projects</p>
                  </div>
                  <div>
                    <p className="text-brand-accent font-bold mb-1">IoT</p>
                    <p className="text-gray-500 uppercase tracking-tighter text-[10px]">Specialization</p>
                  </div>
                  <div>
                    <p className="text-brand-accent font-bold mb-1">2026</p>
                    <p className="text-gray-500 uppercase tracking-tighter text-[10px]">Completion</p>
                  </div>
                </div>
              </div>

              {/* Technical Expertise Preview */}
              <div className="glass-card p-8 group">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-brand-accent">Technical Expertise</h2>
                  <Settings className="w-4 h-4 text-brand-accent/50 group-hover:rotate-90 transition-transform duration-500" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {SKILLS.slice(0, 4).map((s, idx) => (
                    <div key={idx} className="bg-white/5 rounded-xl p-3 flex items-center gap-3 border border-white/5 group-hover:border-brand-accent/20 transition-all">
                      <div className="w-2 h-2 rounded-full bg-brand-accent shadow-[0_0_8px_rgba(0,242,255,1)]" />
                      <span className="text-[11px] font-medium text-gray-300">{s.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expedition Progress Card */}
              <div className="glass-card p-8 flex flex-col justify-between border-brand-secondary/10">
                <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-4">Academic Status</h2>
                <div>
                  <p className="text-lg font-bold text-white mb-1">Cosmos College</p>
                  <p className="text-xs text-gray-400">B.E. Electronics & Communication</p>
                </div>
                <div className="mt-6 pt-6 border-t border-white/5">
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-brand-secondary rounded-full shadow-[0_0_10px_rgba(157,0,255,0.5)]" />
                  </div>
                  <div className="flex justify-between mt-2 text-[9px] font-mono text-brand-secondary uppercase">
                    <span>Year 3</span>
                    <span>75% Complete</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- About Section --- */}
        <section className="py-24 px-6 bg-white/[0.02]" id="about">
          <div className="max-w-7xl mx-auto">
            <SectionTitle subtitle="A glimpse into my journey, drive, and academic background.">
              About Me
            </SectionTitle>

            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <p className="text-lg text-gray-300 leading-relaxed">
                  I am a passionate Electronics and Communication Engineering student with a deep fascination for how hardware and intelligent code intersect to solve real-world problems.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  My work focuses on <span className="text-brand-accent font-semibold">IoT ecosystem design</span>, <span className="text-brand-accent font-semibold">robotics</span>, and <span className="text-brand-accent font-semibold">smart automation</span>. I believe in technology as a tool for sustainable development—whether it's optimizing irrigation or enhancing worker safety with wearables.
                </p>
                <div className="grid sm:grid-cols-2 gap-6 pt-6">
                  <div className="glass-card p-6 border-brand-accent/20">
                    <h4 className="font-display font-bold text-white mb-2">Philosophy</h4>
                    <p className="text-sm text-gray-400">"Building intelligent systems that connect hardware with smart automation."</p>
                  </div>
                  <div className="glass-card p-6 border-brand-secondary/20">
                    <h4 className="font-display font-bold text-white mb-2">Motivation</h4>
                    <p className="text-sm text-gray-400">Real-world problem solving through engineering innovation.</p>
                  </div>
                </div>
              </motion.div>

              <div className="space-y-8">
                <h3 className="text-2xl font-display font-bold flex items-center gap-3">
                  <BookOpen className="text-brand-accent" /> Education
                </h3>
                <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-brand-accent/20">
                  {[
                    { 
                      year: "2021 – 2026", 
                      title: "Bachelor’s in Electronics & Communication", 
                      institution: "Cosmos College of Management and Technology" 
                    },
                    { 
                      year: "2018 – 2020", 
                      title: "+2 Science", 
                      institution: "Bhadrakali Multiple College" 
                    },
                    { 
                      year: "Completed 2018", 
                      title: "Secondary School", 
                      institution: "Shree Jana Mandir Secondary School" 
                    }
                  ].map((edu, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="relative pl-10 group"
                    >
                      <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-brand-bg border-2 border-brand-accent/30 group-hover:border-brand-accent transition-colors z-10 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-brand-accent scale-0 group-hover:scale-100 transition-transform" />
                      </div>
                      <span className="text-[10px] text-brand-accent font-mono font-bold mb-1 block uppercase tracking-tighter">{edu.year}</span>
                      <h4 className="text-md font-bold text-white mb-0.5">{edu.title}</h4>
                      <p className="text-[11px] text-gray-500 font-medium">{edu.institution}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Skills Section --- */}
        <section className="py-24 px-6" id="skills">
          <div className="max-w-7xl mx-auto">
            <SectionTitle subtitle="Technical core competencies across hardware and software domains.">
              Technical Arsenal
            </SectionTitle>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {SKILLS.map((skill, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="glass-card p-5 group cursor-default border-white/5 hover:border-brand-accent/30 transition-all flex flex-col justify-between"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 group-hover:text-brand-accent group-hover:neon-glow transition-all">
                      {React.cloneElement(skill.icon as React.ReactElement, { size: 18 })}
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-accent/20 group-hover:bg-brand-accent group-hover:shadow-[0_0_8px_#00F2FF] transition-all" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[11px] text-gray-200 tracking-tight leading-tight">{skill.name}</h4>
                    <span className="text-[9px] uppercase tracking-widest text-gray-600 mt-2 block font-mono">SYS_{skill.category.substring(0, 3)}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Experience Section --- */}
        <section className="py-24 px-6 relative" id="experience">
          <div className="max-w-7xl mx-auto">
            <SectionTitle subtitle="Professional work and active academic club participation.">
              Experience
            </SectionTitle>

            <div className="grid md:grid-cols-2 gap-8">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="glass-card p-8 border-l-4 border-l-brand-accent hover:border-l-brand-secondary transition-all"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-xl font-display font-bold text-white">{exp.role}</h3>
                      <p className="text-brand-accent font-bold">{exp.company}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-gray-400">
                      {exp.type}
                    </span>
                  </div>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    {exp.description}
                  </p>
                  <div className="flex items-center gap-2 text-brand-accent text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details <ChevronRight className="w-4 h-4" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Services Section --- */}
        <section className="py-24 px-6 bg-brand-secondary/5" id="services">
          <div className="max-w-7xl mx-auto">
            <SectionTitle subtitle="Professional services provided in education and engineering.">
              What I Offer
            </SectionTitle>

            <div className="grid md:grid-cols-2 gap-12">
              {SERVICES.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className="group relative p-8 glass-card border border-white/20 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/10 rounded-full blur-[80px] -mr-16 -mt-16 group-hover:bg-brand-secondary/20 transition-all" />
                  <div className="mb-6 relative z-10">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-4 relative z-10">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed relative z-10">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Projects Section --- */}
        <section className="py-24 px-6 bg-white/[0.02]" id="projects">
          <div className="max-w-7xl mx-auto">
            <SectionTitle subtitle="Selected hardware and IoT projects showcasing technical innovation.">
              Selected Works
            </SectionTitle>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group glass-card flex flex-col border border-white/5 hover:border-brand-accent/30 transition-all duration-500 overflow-hidden bg-gradient-to-b from-[#1F2937]/50 to-[#111827]/80"
                >
                  <div className="h-44 bg-brand-bg/50 relative overflow-hidden flex items-center justify-center border-b border-white/5">
                    {project.imageUrl ? (
                      <img 
                        src={project.imageUrl} 
                        alt={project.title} 
                        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="absolute inset-0 grid-pattern opacity-10" />
                    )}
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="relative z-10 w-20 h-20 glass-card bg-black/40 flex items-center justify-center shadow-2xl border-white/10"
                    >
                      <div className="absolute inset-0 border border-brand-accent/20 rounded-3xl animate-spin-slow opacity-40" />
                      {project.icon}
                    </motion.div>
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map(t => (
                        <span key={t} className="px-2 py-0.5 bg-brand-accent/5 border border-brand-accent/10 rounded-md text-[9px] font-bold text-brand-accent uppercase tracking-widest">
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-lg font-display font-bold text-white mb-3 group-hover:text-brand-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed mb-6 flex-1">
                      {project.description}
                    </p>
                    <div className="pt-6 border-t border-white/5">
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest mb-1">Impact Analysis</p>
                          <p className="text-[10px] text-gray-400 italic leading-tight">"{project.impact}"</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-brand-accent opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Contact Section --- */}
        <section className="py-24 px-6 relative" id="contact">
          <div className="max-w-7xl mx-auto">
            <SectionTitle subtitle="Let's connect and build something innovative together.">
              Contact Gateway
            </SectionTitle>

            <div className="grid lg:grid-cols-2 gap-16 p-10 glass-card bg-gradient-to-br from-cyan-900/10 to-purple-900/10 border-brand-accent/20 shadow-xl shadow-cyan-900/5">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="space-y-8">
                  <div className="flex items-center gap-6 group">
                   <div className="w-14 h-14 glass-card bg-black/40 flex items-center justify-center group-hover:neon-glow group-hover:border-brand-accent transition-all text-brand-accent">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Secure Channel</p>
                      <a href="mailto:seemaghimire57@gmail.com" className="text-lg font-bold text-white hover:text-brand-accent transition-colors">seemaghimire57@gmail.com</a>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 glass-card bg-black/40 flex items-center justify-center group-hover:neon-glow group-hover:border-brand-accent transition-all text-brand-accent">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Direct Line</p>
                      <p className="text-lg font-bold text-white">+977 9847761723</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 glass-card bg-black/40 flex items-center justify-center group-hover:neon-glow group-hover:border-brand-accent transition-all text-brand-accent">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Base Location</p>
                      <p className="text-lg font-bold text-white">Lalitpur, Nepal</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.form
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Identifier</label>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-brand-accent transition-all text-gray-200 placeholder:text-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Return Address</label>
                    <input 
                      type="email" 
                      placeholder="your@email.com" 
                      className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-brand-accent transition-all text-gray-200 placeholder:text-gray-700"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Data Payload</label>
                  <textarea 
                    rows={4} 
                    placeholder="Briefly describe your inquiry..." 
                    className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-brand-accent transition-all resize-none text-gray-200 placeholder:text-gray-700"
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full py-4 bg-brand-accent text-brand-bg font-bold rounded-2xl shadow-xl shadow-cyan-900/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-xs"
                >
                  Initiate Connection <ExternalLink className="w-4 h-4" />
                </button>
              </motion.form>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="py-12 border-t border-white/5 bg-brand-bg/50 backdrop-blur-xl relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-8 border-white/5">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                <span className="text-2xl">🎓</span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-white uppercase tracking-tight">Cosmos College of Management and Technology</p>
                <p className="text-[10px] text-gray-500 font-mono">B.E. Electronics & Communication (2021-2026)</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-8">
              <div className="hidden sm:block text-right">
                <p className="text-[10px] font-mono text-brand-accent uppercase opacity-60">LAT: 27.6588° N</p>
                <p className="text-[10px] font-mono text-brand-accent uppercase opacity-60">LON: 85.3247° E</p>
              </div>
              <div className="h-10 w-[1px] bg-white/10 hidden sm:block"></div>
              <div className="flex flex-col items-end">
                <div className="flex gap-2 items-center">
                  <div className="w-1.5 h-1.5 bg-brand-accent rounded-full animate-pulse shadow-[0_0_8px_#00F2FF]" />
                  <span className="text-[10px] text-brand-accent font-bold uppercase tracking-tighter">Live Status: Open for Collabs</span>
                </div>
                <p className="text-[9px] text-gray-600 font-mono">GMT +5:45 (Kathmandu, NP)</p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500">
            <div className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-brand-accent rounded flex items-center justify-center transition-all group-hover:neon-glow">
                <Cpu className="w-4 h-4 text-brand-bg" />
              </div>
              <span className="font-display font-bold text-white text-xs tracking-widest uppercase">SEEMA GHIMIRE</span>
            </div>
            <p className="text-[10px] uppercase tracking-widest font-medium opacity-50">
              © {new Date().getFullYear()} Precision Lab. All Rights Reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="https://www.linkedin.com/in/seema-ghimire-ab3208362" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand-accent transition-colors"><Linkedin className="w-4 h-4" /></a>
              <a href="mailto:seemaghimire57@gmail.com" className="text-gray-500 hover:text-brand-accent transition-colors"><Mail className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
