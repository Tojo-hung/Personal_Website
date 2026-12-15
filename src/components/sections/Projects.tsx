"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, FileText, X } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";

import type { ProjectRecord } from "@/types/projects";

const LazyModelViewer = dynamic(() => import("@/components/cad/ModelViewer"), {
  ssr: false,
  loading: () => (
    <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-white/10 bg-background/60 p-4 shadow-[0_20px_80px_rgba(0,0,0,0.25)]">
      <div className="flex h-[22rem] w-full items-center justify-center rounded-[1.25rem] border border-white/8 bg-gradient-to-br from-white/[0.06] via-transparent to-primary/10 md:h-[28rem]">
        <div className="rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-center backdrop-blur-md">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-primary/90">
            Loading Viewer
          </p>
          <p className="mt-2 text-sm text-white/70">
            Preparing the interactive CAD preview...
          </p>
        </div>
      </div>
    </div>
  ),
});

const projectsData: ProjectRecord[] = [
  {
    id: "aquafoil",
    title: "aQuaFoil",
    subtitle: "Sustainable Foiling Moth · SuMoth Challenge 2027",
    tag: "Leadership · Hydrofoil Design",
    year: "2025 - 2027",
    role: "Co-Founder & Team Captain",
    tools: "Fusion 360 · OpenFOAM · Ansys · MarineShift360 · Python",
    summary:
      "Co-founded and captain a 30+ student team building a sustainable, competition-grade foiling Moth for the 2027 SuMoth Challenge on Lake Garda.",
    description:
      "I co-founded aQuaFoil with Andrew Chisholm in the fall of 2025. We are a Queen's University design team building a foiling Moth, an 11 ft single-handed dinghy that lifts its whole hull out of the water on hydrofoils and sails at 15 to 20+ knots.\n\nThe SuMoth Challenge adds a hard constraint: every material and fabrication choice has to meet measurable sustainability standards. Our answer is a flax and bio-epoxy composite hull with a timber structure, where CFD, FEA and MarineShift360 lifecycle assessments back each decision.\n\nWe are now in the 2026 design phase, freezing the hull, foil and control system geometry. The boat gets built in winter 2027 and races at Foiling Week in Malcesine, Italy in summer 2027. Below is the main lifting hydrofoil I modelled in Fusion 360.",
    bullets: [
      "Co-leading 30+ students across CFD, structures, systems, sonar and business sub-teams.",
      "Designed the main lifting hydrofoil (~870 mm span) in Fusion 360.",
      "Built an OpenFOAM CFD pipeline for lift, drag and cavitation analysis of the hull and foil profiles.",
      "Used Ansys to predict how the flax / bio-epoxy composite structure behaves under up to 400 kg of load.",
      "Running MarineShift360 lifecycle assessments to keep material choices within the SuMoth sustainability budget.",
      "Co-wrote the team's article on sustainable marine composites, published on aquafoil.ca.",
    ],
    color: "from-[#0f152a] to-[#1a2544]",
    image: "/images/moth-sailing.webp",
    gallery: [],
    pills: ["Leadership", "Hydrofoil Design", "CFD", "Sustainable Composites"],
    githubUrl: "https://github.com/Tojo-hung/Hull_Design",
    liveUrl: "https://www.aquafoil.ca/",
    model3d: {
      src: "/models/aquafoil-foil.glb",
      poster: "/images/moth-sailing.webp",
      alt: "Interactive CAD preview of the aQuaFoil main lifting hydrofoil.",
      cameraOrbit: "30deg 55deg 100%",
      cameraTarget: "auto auto auto",
      fieldOfView: "30deg",
    },
  },
  {
    id: "cssic",
    title: "CSSIC",
    subtitle: "Canadian Student Semiconductor Industry Conference",
    tag: "Event Organizing · Semiconductors",
    year: "2026 - 2027",
    role: "Logistics Coordinator",
    tools: "Panel Design · Speaker Outreach · Event Logistics",
    summary:
      "Helping run the inaugural student-led conference connecting undergraduate engineers with Canada's semiconductor industry.",
    description:
      "Canadian semiconductor firms are scaling faster than the country can train engineers, yet very few upskilling programs reach undergraduates while they are choosing their careers. CSSIC is a student-led conference built to close that gap by showcasing domestic career pathways and connecting students directly with industry leaders.\n\nThe inaugural conference runs on January 21st, 2027 in Ottawa and Kanata North. As a Logistics Coordinator on the 10-person organizing team, I lead panel development: deciding what the panels cover, who should be on them, and how they fit the rest of the day.",
    bullets: [
      "Leading panel development, built around sector outlooks for Canadian semiconductors and the skills students need to get hired.",
      "Identifying target speakers for each panel and running speaker outreach.",
      "Coordinating panel plans with the team's industry and academic advisors.",
      "Working with the logistics team on the event schedule across the Ottawa and Kanata North venues.",
    ],
    color: "from-white to-[#e6ebf2]",
    image: "/images/cssic-logo.png",
    imageFit: "contain",
    gallery: [],
    pills: ["Event Organizing", "Semiconductors", "Speaker Outreach"],
    liveUrl: "https://www.cssic.ca/",
  },
  {
    id: "muon-tof",
    title: "Muon Time of Flight",
    subtitle: "Cosmic-Ray Particle Physics Experiment",
    tag: "Experimental Physics · Particle Detection",
    year: "Fall 2026",
    role: "Simulation, Calibration & Data Analysis",
    tools: "Geant4 · Python · LabVIEW · NIM Electronics · PMT Scintillators",
    summary:
      "Measured the relativistic speed of cosmic-ray muons (0.988 ± 0.073 c) using dual scintillator paddles, NIM timing electronics, and a Geant4 Monte Carlo simulation.",
    description:
      "Measured the speed of sea-level cosmic-ray muons by timing coincident detections across two plastic scintillator paddles coupled to photomultiplier tubes at separations up to 3.36 m. Using a NIM coincidence timing chain (TFA, CFD, 200 ft delay line, TPHC, and MCA), a weighted linear fit across four valid runs yielded v = 0.988 ± 0.073 c (R² = 0.9917), matching our Geant4 simulation.\n\nI led the analytical modeling, Geant4 Monte Carlo simulation, full-system timing calibration, and Python statistical analysis.",
    bullets: [
      "Built a Python + Geant4 Monte Carlo simulation using the CAPRICE94 muon spectrum and 0.25 ns electronic jitter convolution.",
      "Calibrated the full PMT-to-MCA timing chain with an ORTEC 462 Time Calibrator (0.8863 ± 0.0014 ns/bin, R² = 0.99994).",
      "Extracted peak flight times via Poisson-weighted Gaussian fits with reduced chi-squared uncertainty inflation.",
      "Measured muon velocity of 0.988 ± 0.073 c across 1.00 m to 3.36 m paddle separations, including a multi-floor stairwell run.",
    ],
    color: "from-[#050814] to-[#0f2447]",
    image: "/images/muoncascade.jpg",
    gallery: [
      {
        src: "/images/muon_TOF_apparatus.jpg",
        caption: "Dual-paddle scintillator apparatus",
      },
      {
        src: "/images/muon_TOF_data.png",
        caption: "Distance vs. peak time linear fit (v = 0.988 ± 0.073 c)",
      },
      {
        src: "/images/muon_TOF_spectrum_MCA.png",
        caption: "MCA timing spectrum (Trial 5, 3.36 m)",
      },
      {
        src: "/images/sim_tof_no_jitter.png",
        caption: "Geant4 Monte Carlo TOF simulation (no jitter)",
      },
      {
        src: "/images/sim_tof_with_jitter.png",
        caption: "Geant4 simulation with 0.25 ns electronic jitter",
      },
    ],
    pills: ["Experimental Physics", "Geant4", "Python", "Data Analysis"],
    reportUrl: "/muon_TOF_report.pdf",
  },
  {
    id: "pole-figure-viewer",
    title: "Pole Figure Viewer",
    subtitle: "Crystallographic Texture Tool",
    tag: "Materials Science · Software",
    year: "2026",
    role: "Developer",
    tools: "TypeScript · React · Python · X-ray Diffraction",
    summary:
      "Built a browser-based viewer for X-ray pole figure measurements, used to visualize crystallographic texture in metals.",
    description:
      "Crystallographic texture describes how the grains in a metal are oriented, and it is measured with X-ray pole figures. I built a viewer that reads Philips / PANalytical .PLF pole figure files directly in the browser, so measurements can be checked and shared without specialized software.\n\nThe figures below show a strong cube texture in a 4N aluminum foil sample, first from the lab's MTM-FHM analysis and then rendered in the viewer.",
    bullets: [
      "Normalizes measured intensities to multiples of a random distribution (m.r.d.).",
      "Projects pole figures stereographically or equal-area, with adjustable contour levels and color maps.",
      "Calculates texture metrics and exports figures and data as PNG / CSV.",
      "Runs entirely in the browser, so no data is uploaded anywhere.",
    ],
    color: "from-[#14202b] to-[#0b1118]",
    image: "/images/pole-figure-viewer.png",
    gallery: [
      { src: "/images/cube-texture-111-200.png", caption: "Cube texture: {111} and {200} pole figures" },
      { src: "/images/pole-figure-viewer.png", caption: "Same foil in the Pole Figure Viewer" },
    ],
    pills: ["Materials Science", "X-ray Diffraction", "Software"],
    liveUrl: "/tools",
  },
  {
    id: "aquatonomous",
    title: "aQuatonomous",
    subtitle: "RoboBoat 2026",
    tag: "Autonomous Systems · Mechanical Team Director",
    year: "2024 - 2026",
    role: "Mechanical Team Director",
    tools: "SolidWorks · FDM 3D Printing · Fiberglass Composites · Project Management",
    summary:
      "Mechanical team director for the Queen's autonomous surface vehicle team. Designed and manufactured fiberglass hulls.",
    description:
      "As the Mechanical Team Director for Queen's University's autonomous surface vehicle team, I manage the full mechanical lifecycle for the RoboBoat challenge, from parametric CAD in SolidWorks to on-water testing.\n\nI developed a unique fabrication process utilizing FDM 3D printed mold segments glued together for a full-scale mold.",
    bullets: [
      "Designed an optimized, segmented 3D printed hull mold strategy.",
      "Manufactured a modular aluminum crossbeam platform for sensitive IMU, electronics, and propulsion hardware.",
      "Coordinated a multi-disciplinary team to integrate electrical interfaces securely.",
    ],
    color: "from-blue-900 to-indigo-900",
    image: "/images/aquatonomous-hero.jpg",
    gallery: [
      { src: "/images/aq-layup.jpg", caption: "Build" },
      { src: "/images/aq-water.jpg", caption: "Testing" },
      { src: "/images/aq-assembly.png", caption: "CAD" },
      { src: "/images/aq-mold.jpg", caption: "Mold" },
    ],
    pills: [
      "SolidWorks",
      "FDM 3D Printing",
      "Fiberglass Composites",
      "Project Management",
    ],
    githubUrl: "https://github.com/aQuatonomous",
    liveUrl: "https://aquatonomous.vercel.app/",
    model3d: {
      src: "/models/Frontenac_Assembly.glb",
      poster: "/images/aq-assembly.png",
      alt: "Interactive CAD preview of the aQuatonomous RoboBoat hull assembly.",
      cameraOrbit: "35deg 68deg 130%",
      cameraTarget: "auto auto auto",
      fieldOfView: "28deg",
    },
  },
  {
    id: "csa-arm",
    title: "CSA Robotic Arm",
    subtitle: "End-Effector",
    tag: "Space · Robotics · Design",
    year: "Winter 2025",
    role: "Designer",
    tools: "SolidWorks · FEA · FDM 3D Printing",
    summary:
      "Designed a robotic arm end-effector prototype in collaboration with the Canadian Space Agency.",
    description:
      "Partnering with the Canadian Space Agency, I designed a robotic arm end-effector prototype capable of handling irregular payloads. The CSA provided strict constraints regarding size, mass budget, and payload retention.\n\nWe translated mission objectives into parametric models utilizing SolidWorks, combining rigid PLA+ structural components with flexible TPU grip pads.",
    bullets: [
      "Conducted FEA simulations to find a geometry that allowed for a Fin Ray inspired compliant mechanism built with PLA and TPU using an FDM 3D printer.",
      "Iterated on the design to optimize weight and size constraints.",
      "Tested and successfully validated payload retention and grip force.",
    ],
    color: "from-zinc-800 to-zinc-950",
    image: "/images/csa-arm-hero.jpg",
    gallery: [
      { src: "/images/csa-fea.png", caption: "FEA" },
      { src: "/images/csa-assembly.png", caption: "CAD" },
    ],
    pills: ["SolidWorks", "FEA", "Teamwork"],
  },
  {
    id: "foil-gauge",
    title: "Windsurf Foil Gauge",
    subtitle: "Precision Tool",
    tag: "Product Design · Business",
    year: "2023",
    role: "Creator",
    tools: "3D Scanning · Fusion 360 · FDM",
    summary:
      "Designed, prototyped, and sold an FDM-printed gauge to measure wing angle of attack for Olympic windsurfing.",
    description:
      "In Olympic iQFOiL windsurfing, wing angle of attack is critical for tuning hydrofoil lift. Having competed internationally, I realized athletes lacked a reliable tool for this, so I designed a purpose-built precision gauge.\n\nI captured the foil geometry using 3D scanning, designing a two-part gauge via Fusion 360 that mounts without the need for user calibration.",
    bullets: [
      "Integrated a digital angle gauge into the design, reducing setup time to under 30 seconds.",
      "Iterated prototype geometry for maximum user friendliness.",
      "Manufactured and sold over 25 units to international sailors.",
    ],
    color: "from-purple-900/40 to-black",
    image: "/images/iqfoil-start.JPG",
    gallery: [],
    pills: ["Product Design", "Business", "Entrepreneurship"],
    model3d: {
      src: "/models/foil-gauge.glb",
      poster: "/images/hero-4.jpg",
      alt: "Interactive CAD preview of the windsurf foil gauge.",
      cameraOrbit: "20deg 70deg 120%",
      cameraTarget: "auto auto auto",
      fieldOfView: "22deg",
    },
  },
];

function ProjectLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => event.stopPropagation()}
      className="rounded-full bg-white/5 p-2 text-muted transition-colors hover:bg-white/10 hover:text-primary"
    >
      <span className="sr-only">{label}</span>
      {icon}
    </a>
  );
}

export default function Projects() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const mounted = typeof document !== "undefined";

  const selectedProject = projectsData.find((project) => project.id === selectedId);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    document.body.style.overflow = selectedId ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mounted, selectedId]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedImageIndex === null || !selectedProject) {
        if (event.key === "Escape" && selectedId) {
          setSelectedId(null);
        }
        return;
      }

      const totalImages = selectedProject.gallery.length;

      if (event.key === "ArrowRight") {
        setSelectedImageIndex((current) =>
          current !== null ? (current + 1) % totalImages : 0,
        );
      } else if (event.key === "ArrowLeft") {
        setSelectedImageIndex((current) =>
          current !== null ? (current - 1 + totalImages) % totalImages : 0,
        );
      } else if (event.key === "Escape") {
        setSelectedImageIndex(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedId, selectedImageIndex, selectedProject]);

  const openModal = (projectId: string) => {
    setSelectedId(projectId);
  };

  const closeModal = () => {
    setSelectedImageIndex(null);
    setSelectedId(null);
  };

  return (
    <section id="projects" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="mb-2 font-mono text-sm uppercase tracking-widest text-primary">
            Selected Work
          </div>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projectsData.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: "easeOut",
              }}
              onClick={() => openModal(project.id)}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="pointer-events-none absolute -inset-0.5 z-0 rounded-3xl bg-primary/20 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" />

              <div
                className={`relative z-10 flex h-64 w-full items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1152px) 536px, (min-width: 768px) 50vw, 100vw"
                    className={`transition-transform duration-500 group-hover:scale-105 ${
                      project.imageFit === "contain" ? "object-contain p-10 pb-16" : "object-cover"
                    }`}
                  />
                ) : (
                  <span className="font-mono font-bold uppercase tracking-widest text-primary opacity-70 drop-shadow-md transition-opacity group-hover:opacity-100">
                    {project.title}
                  </span>
                )}

                {project.model3d && (
                  <div className="absolute left-5 top-5 rounded-full border border-primary/30 bg-black/45 px-3 py-1 text-[0.65rem] font-mono uppercase tracking-[0.25em] text-primary backdrop-blur-md">
                    3D Ready
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80" />
              </div>

              <div className="relative z-10 flex flex-grow flex-col bg-surface p-8">
                <div className="mb-3 text-xs font-mono text-primary">{project.tag}</div>
                <h3 className="mb-3 text-2xl font-bold tracking-tight">{project.title}</h3>
                <p className="mb-6 flex-grow font-light text-muted">{project.summary}</p>

                <div className="mt-auto flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.pills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  <div className="flex min-h-[4rem] items-center gap-4 border-t border-white/5 pt-4">
                    {project.githubUrl && (
                      <ProjectLink
                        href={project.githubUrl}
                        label="GitHub"
                        icon={
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="h-5 w-5"
                          >
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                          </svg>
                        }
                      />
                    )}
                    {project.liveUrl && (
                      <ProjectLink
                        href={project.liveUrl}
                        label="Live Site"
                        icon={<ExternalLink className="h-5 w-5" />}
                      />
                    )}
                    {project.reportUrl && (
                      <ProjectLink
                        href={project.reportUrl}
                        label="Read Report (PDF)"
                        icon={<FileText className="h-5 w-5" />}
                      />
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedId && selectedProject && (
              <div className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={closeModal}
                  className="pointer-events-auto absolute inset-0 bg-black/80 backdrop-blur-sm"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="pointer-events-auto relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-y-auto rounded-3xl border border-white/10 bg-surface shadow-[0_0_50px_rgba(0,0,0,0.5)]"
                >
                  <div className="relative">
                    <div
                      className={`relative flex h-64 w-full items-center justify-center bg-gradient-to-br ${selectedProject.color} md:h-96`}
                    >
                      {selectedProject.image ? (
                        <Image
                          src={selectedProject.image}
                          alt={selectedProject.title}
                          fill
                          sizes="(min-width: 1024px) 1024px, 100vw"
                          className={
                            selectedProject.imageFit === "contain"
                              ? "object-contain p-10 pb-24 md:p-16 md:pb-32"
                              : "object-cover"
                          }
                        />
                      ) : (
                        <span className="font-mono text-2xl font-bold uppercase tracking-widest text-primary shadow-sm">
                          {selectedProject.title}
                        </span>
                      )}

                      <div
                        className={`absolute inset-0 bg-gradient-to-t from-surface to-transparent ${
                          selectedProject.imageFit === "contain" ? "via-transparent" : "opacity-90"
                        }`}
                      />
                    </div>

                    <button
                      onClick={closeModal}
                      className="fixed right-6 top-6 z-[110] rounded-full border border-white/10 bg-black/40 p-2 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  <div className="relative p-8 md:p-12">
                    <div className="flex flex-col gap-12 md:flex-row">
                      <div className="md:w-2/3">
                        <h3 className="mb-2 text-4xl font-bold tracking-tight md:text-5xl">
                          {selectedProject.title}
                        </h3>
                        <div className="mb-8 text-xl font-light italic text-primary">
                          {selectedProject.subtitle}
                        </div>

                        <div className="max-w-none">
                          {selectedProject.description.split("\n").map((paragraph, index) => (
                            <p
                              key={`${selectedProject.id}-paragraph-${index}`}
                              className="mb-4 font-light leading-relaxed text-muted"
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>

                        {selectedProject.model3d && (
                          <LazyModelViewer model={selectedProject.model3d} />
                        )}

                        <h4 className="mt-10 mb-4 border-b border-white/10 pb-2 text-xl font-bold">
                          Key Engineering Scope
                        </h4>
                        <ul className="mb-8 space-y-3 font-light text-muted">
                          {selectedProject.bullets.map((bullet, index) => (
                            <li key={`${selectedProject.id}-bullet-${index}`} className="flex gap-3">
                              <span className="mt-1 text-primary">▹</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        {selectedProject.gallery.length > 0 && (
                          <>
                            <h4 className="mt-10 mb-6 border-b border-white/10 pb-2 text-xl font-bold">
                              Gallery
                            </h4>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                              {selectedProject.gallery.map((image, index) => (
                                <button
                                  key={`${selectedProject.id}-gallery-${index}`}
                                  type="button"
                                  onClick={() => setSelectedImageIndex(index)}
                                  className="group relative aspect-video overflow-hidden rounded-xl border border-white/5 bg-background/50 text-left"
                                >
                                  <Image
                                    src={image.src}
                                    alt={image.caption}
                                    fill
                                    sizes="(min-width: 1024px) 320px, (min-width: 768px) 25vw, (min-width: 640px) 45vw, 100vw"
                                    className="object-cover transition-transform group-hover:scale-105"
                                  />
                                  <div className="absolute inset-0 z-10 hidden bg-black/0 transition-colors group-hover:bg-black/20 md:block" />
                                  <div className="absolute inset-x-0 bottom-0 z-20 bg-black/60 p-2 text-center font-mono text-xs text-white backdrop-blur-sm">
                                    {image.caption}
                                  </div>
                                </button>
                              ))}
                            </div>
                          </>
                        )}
                      </div>

                      <div className="md:w-1/3">
                        <div className="sticky top-6 rounded-2xl border border-white/5 bg-background p-6">
                          <h4 className="mb-6 text-lg font-bold">Project Specs</h4>

                          <div className="space-y-4 font-mono text-sm">
                            <div>
                              <div className="mb-1 text-muted/60">Role</div>
                              <div className="text-foreground">{selectedProject.role}</div>
                            </div>
                            <div>
                              <div className="mb-1 text-muted/60">Timeline</div>
                              <div className="text-foreground">{selectedProject.year}</div>
                            </div>
                            <div>
                              <div className="mb-1 text-muted/60">Tools</div>
                              <div className="text-primary">{selectedProject.tools}</div>
                            </div>
                          </div>

                          <div className="mt-8 border-t border-white/5 pt-8">
                            <h4 className="mb-4 text-lg font-bold">Tags</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedProject.pills.map((pill) => (
                                <span
                                  key={`${selectedProject.id}-${pill}`}
                                  className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary"
                                >
                                  {pill}
                                </span>
                              ))}
                            </div>
                          </div>

                          {selectedProject.reportUrl && (
                            <div className="mt-8 border-t border-white/5 pt-6">
                              <a
                                href={selectedProject.reportUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-black"
                              >
                                <FileText className="h-4 w-4" />
                                Read Full Report (PDF)
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}

      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedImageIndex !== null && selectedProject && (
              <div className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelectedImageIndex(null)}
                  className="pointer-events-auto absolute inset-0 cursor-pointer bg-black/95 backdrop-blur-md"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="pointer-events-auto relative flex max-h-screen w-full max-w-7xl flex-col items-center justify-center p-4"
                >
                  <button
                    onClick={() => setSelectedImageIndex(null)}
                    className="absolute right-4 top-4 z-50 rounded-full border border-white/10 bg-black/50 p-3 text-white transition-colors hover:bg-white hover:text-black md:right-8 md:top-8"
                  >
                    <X size={24} />
                  </button>

                  {selectedProject.gallery.length > 1 && (
                    <>
                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          setSelectedImageIndex(
                            (selectedImageIndex - 1 + selectedProject.gallery.length) %
                            selectedProject.gallery.length,
                          );
                        }}
                        className="absolute left-4 z-50 hidden rounded-full border border-white/10 bg-black/50 p-3 text-white transition-colors hover:bg-white hover:text-black sm:block md:left-8"
                      >
                        <ChevronLeft size={32} />
                      </button>
                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          setSelectedImageIndex(
                            (selectedImageIndex + 1) % selectedProject.gallery.length,
                          );
                        }}
                        className="absolute right-4 z-50 hidden rounded-full border border-white/10 bg-black/50 p-3 text-white transition-colors hover:bg-white hover:text-black sm:block md:right-8"
                      >
                        <ChevronRight size={32} />
                      </button>
                    </>
                  )}

                  <div
                    className="relative h-[75vh] w-full cursor-pointer md:h-[85vh]"
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedImageIndex(
                        (selectedImageIndex + 1) % selectedProject.gallery.length,
                      );
                    }}
                  >
                    <Image
                      src={selectedProject.gallery[selectedImageIndex].src}
                      alt={selectedProject.gallery[selectedImageIndex].caption}
                      fill
                      sizes="(min-width: 1280px) 1280px, 100vw"
                      className="object-contain drop-shadow-2xl"
                    />
                  </div>

                  <div className="mt-6 text-center font-mono font-medium tracking-wider text-white/70">
                    {selectedProject.gallery[selectedImageIndex].caption}
                    <span className="ml-3 opacity-50">
                      ({selectedImageIndex + 1} / {selectedProject.gallery.length})
                    </span>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
