"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import {
  Atom,
  Compass,
  Microscope,
  FlaskConical,
  Database,
  Box,
  PenTool,
  Boxes,
  Kanban,
  Languages,
} from "lucide-react";

type SkillItem = {
  title: string;
  icon: React.ReactNode;
  imgSrc?: string;
  url?: string;
};

// Mock data acting as if fetched from Sanity
const skillsData: SkillItem[] = [
  { title: "XRD", icon: <Atom className="w-8 h-8" /> },
  { title: "Texture Analysis", icon: <Compass className="w-8 h-8" /> },
  { title: "Materials Characterization", icon: <Microscope className="w-8 h-8" /> },
  { title: "Materials Preparation", icon: <FlaskConical className="w-8 h-8" /> },
  { title: "Python", icon: <Database className="w-8 h-8" />, imgSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/1280px-Python-logo-notext.svg.png", url: "https://www.python.org" },
  { title: "SolidWorks", icon: <Box className="w-8 h-8" />, imgSrc: "https://icon.horse/icon/solidworks.com", url: "https://www.solidworks.com" },
  { title: "Fusion 360", icon: <PenTool className="w-8 h-8" />, imgSrc: "https://upload.wikimedia.org/wikipedia/commons/d/db/Fusion360_Logo.svg", url: "https://www.autodesk.com/products/fusion-360" },
  { title: "3D Printing", icon: <Boxes className="w-8 h-8" /> },
  { title: "Project Management", icon: <Kanban className="w-8 h-8" /> },
  { title: "French (Bilingual)", icon: <Languages className="w-8 h-8" />, url: "https://julesverne.csf.bc.ca/" },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10" ref={ref}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16 text-center md:text-left"
        >
          <div className="text-sm uppercase tracking-widest text-primary mb-2 font-mono">Capabilities</div>
          <h2 className="text-4xl md:text-5xl font-bold font-sans tracking-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-hover">Skills</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {skillsData.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
              className="group relative bg-[#111111] border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-primary/50 transition-all cursor-crosshair overflow-hidden"
            >
              {/* Subtle Purple Glow on Hover */}
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500 rounded-2xl pointer-events-none" />
              <div className="absolute -inset-0.5 bg-primary/0 group-hover:bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none z-0" />

              <div className="relative z-10 text-muted group-hover:text-primary transition-colors duration-300 mb-4 flex items-center justify-center h-10 w-10">
                {skill.imgSrc ? (
                  <Image src={skill.imgSrc} alt={`${skill.title} logo`} width={32} height={32} className="object-contain opacity-80 group-hover:opacity-100 transition-opacity drop-shadow-sm" unoptimized />
                ) : (
                  skill.icon
                )}
              </div>
              <h3 className="relative z-10 text-base font-bold font-sans tracking-tight text-foreground leading-snug">
                {skill.url ? (
                  <a
                    href={skill.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors duration-300 decoration-primary/30 hover:underline underline-offset-4"
                  >
                    {skill.title}
                  </a>
                ) : (
                  skill.title
                )}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
