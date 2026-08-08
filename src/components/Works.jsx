import React, { useState } from "react";
import Tilt from "react-tilt";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

const categories = [
  "All",
  "Backend & Systems",
  "Full Stack",
  "Mobile Apps",
  "SaaS & Microservices",
  "Web Tools",
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35 }}
      className="w-full flex"
    >
      <Tilt
        options={{ max: 15, scale: 1.02, speed: 400 }}
        className="w-full flex flex-col"
      >
        <div className="glass-card glass-card-hover rounded-3xl p-5 border border-white/10 flex flex-col justify-between h-full group relative overflow-hidden">
          {/* Status Badge Ribbon if Upcoming Launch */}
          {project.status && (
            <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-accent-emerald to-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-lg border border-white/20 animate-pulse">
              {project.status}
            </div>
          )}

          {/* Card Media Header */}
          <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-4 bg-black/40 border border-white/5">
            {project.is_backend_architecture ? (
              /* Backend Architecture & Code Mockup Panel */
              <div className="w-full h-full p-4 bg-[#0d1117] font-mono text-xs text-secondary flex flex-col justify-between select-none">
                <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-[10px] text-accent-cyan font-semibold uppercase tracking-wider">
                    REST API Microservices Engine
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 my-auto">
                  {project.backendStats &&
                    project.backendStats.map((stat, i) => (
                      <div
                        key={i}
                        className="bg-white/5 p-2 rounded-lg border border-white/5 flex flex-col"
                      >
                        <span className="text-[10px] text-secondary">{stat.label}</span>
                        <span className="text-sm font-bold text-accent-cyan">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                </div>

                <div className="text-[11px] text-accent-emerald pt-1 flex items-center gap-1">
                  <span className="text-white/40">POST</span> /api/v1/auth/verify-driver
                  <span className="ml-auto text-[9px] bg-accent-emerald/20 text-accent-emerald px-1.5 py-0.5 rounded border border-accent-emerald/40">
                    200 OK
                  </span>
                </div>
              </div>
            ) : (
              /* Regular Project Image Screen */
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            )}

            {/* Category Tag Overlay */}
            <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
              <span className="text-[11px] font-medium text-white">
                {project.category}
              </span>
            </div>
          </div>

          {/* Project Details */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              {project.role && (
                <span className="text-[11px] font-semibold text-accent-cyan bg-accent-cyan/10 px-2.5 py-1 rounded-md border border-accent-cyan/20 inline-block mb-2">
                  {project.role}
                </span>
              )}
              <h3 className="text-white text-xl font-bold tracking-tight mb-2 group-hover:text-accent transition-colors">
                {project.name}
              </h3>
              <p className="text-secondary text-sm leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </p>
            </div>

            <div>
              {/* Technology Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags &&
                  project.tags.map((tag, idx) => (
                    <span
                      key={tag.name + idx}
                      className={`text-xs font-medium px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 ${tag.color || "text-white"
                        }`}
                    >
                      #{tag.name}
                    </span>
                  ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-white/10 flex items-center flex-wrap gap-2 justify-between">
                <div className="flex items-center gap-2 flex-wrap">
                  {project.play_store_link && (
                    <a
                      href={project.play_store_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-emerald-400 bg-emerald-500/20 hover:bg-emerald-500/30 px-3 py-1.5 rounded-lg border border-emerald-500/40 transition-all shadow-sm"
                    >
                      <svg className="w-3.5 h-3.5 fill-current text-emerald-400" viewBox="0 0 24 24">
                        <path d="M3.609 1.814L13.792 12 3.61 22.186a1.99 1.99 0 0 1-.61-1.425V3.239c0-.54.219-1.029.609-1.425zM15.206 13.414l2.671 2.671-12.87 7.355 10.199-10.026zm0-2.828L5.007.56 17.877 7.915l-2.671 2.671zM18.847 9.043l2.84 1.623c.7.4.7 1.054 0 1.454l-2.84 1.623-2.122-2.122 2.122-2.178z"/>
                      </svg>
                      <span>Google Play</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                  {project.doc_link && (
                    <a
                      href={project.doc_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-accent-cyan bg-accent-cyan/20 hover:bg-accent-cyan/40 px-3 py-1.5 rounded-lg border border-accent-cyan/40 transition-all"
                    >
                      <span>Swagger / API Docs </span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                  {project.source_code_link && (
                    <a
                      href={project.source_code_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-accent-cyan bg-accent/20 hover:bg-accent/40 px-3 py-1.5 rounded-lg border border-accent/40 transition-all"
                    >
                      <span>Live Site</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                  {project.is_private && !project.doc_link && !project.source_code_link && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-secondary/80 font-medium bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      Private Enterprise Codebase
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects =
    activeTab === "All"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <>
      <motion.div variants={textVariant()} className="text-center flex flex-col items-center">
        <p className={`${styles.sectionSubText} uppercase tracking-wider text-accent-cyan font-medium`}>
          My Work Showcase
        </p>
        <h2 className={styles.sectionHeadText}>Featured Projects.</h2>
        <p className="mt-3 text-secondary text-[16px] max-w-2xl text-center">
          Real-world software engineering projects covering backend microservices, high-concurrency systems, mobile apps, and full-stack SaaS platforms.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <div className="mt-10 flex flex-wrap justify-center items-center gap-2.5">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${activeTab === cat
                ? "bg-gradient-to-r from-accent to-[#7a4fdc] text-white shadow-glow"
                : "bg-white/5 hover:bg-white/10 border border-white/10 text-secondary hover:text-white"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.name + idx}
              project={project}
              index={idx}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
