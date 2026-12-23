import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Sparkles,
  ArrowUpRight,
  Layers3,
  ShieldCheck,
  BrainCircuit,
  Globe,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const Projects = () => {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      image: "/images/aqi.png",
      title: "Karachi AQI Forecasting System",
      category: "ML/MLOps",
      icon: <Layers3 size={17} />,
      description:
        "An end-to-end Machine Learning + MLOps pipeline for forecasting Air Quality Index (AQI) in Karachi using automated feature engineering, model training, GitHub Actions CI/CD, MongoDB model registry, and a live Streamlit dashboard.",
      link: "https://github.com/123MRaahimRizwan/AQI_Prediction_10_Pearls",
    },
    {
      image: "/images/threat_analyzer.png",
      title: "Threat Intelligence System",
      category: "AI/Security",
      icon: <ShieldCheck size={17} />,
      description:
        "A RAG-based threat intelligence system that detects anomalies in server logs and provides contextualized security alerts with LLM-generated mitigation plans and performance analytics.",
      link: "https://github.com/123MRaahimRizwan/SENTEC-Security-Analyzer",
    },
    {
      image: "/images/chatbot.png",
      title: "AI Chatbot for NED University",
      category: "AI/RAG",
      icon: <BrainCircuit size={17} />,
      description:
        "A production-ready Retrieval-Augmented Generation chatbot built to help students and outsiders explore everything about NED University with accurate AI-powered responses.",
      link: "https://github.com/123MRaahimRizwan/NED-Chatbot",
    },
    {
      image: "/images/youtube_clone.png",
      title: "YouTube Clone",
      category: "Web Dev",
      icon: <Globe size={17} />,
      description:
        "A fully responsive YouTube clone built with ReactJS and Material UI featuring API-driven video search, playback, dynamic routing, and modern UI interactions.",
      link: "https://github.com/123MRaahimRizwan/YouTube-Clone",
    },
  ];

  const categories = [
    "all",
    "ML/MLOps",
    "AI/Security",
    "AI/RAG",
    "Web Dev",
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="
        relative min-h-screen overflow-hidden
        bg-[#110907] px-6 md:px-12
        py-28 md:py-36 font-poppins
      "
    >
      {/* BACKGROUND ATMOSPHERE */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        <div className="
          absolute top-[-10%] right-[-10%]
          w-[550px] h-[550px]
          rounded-full bg-[#8F2117]/10 blur-[150px]
        " />

        <div className="
          absolute bottom-[-10%] left-[-10%]
          w-[500px] h-[500px]
          rounded-full bg-[#66331F]/10 blur-[150px]
        " />

        <div className="
          absolute inset-0 opacity-[0.025]
          bg-[linear-gradient(rgba(220,200,180,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(220,200,180,0.3)_1px,transparent_1px)]
          bg-[size:80px_80px]
        " />

        <div className="
          absolute top-0 left-0 w-full h-px
          bg-gradient-to-r from-transparent via-[#80352B]/40 to-transparent
        " />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="
              text-[#D21B17] font-mono
              text-xs tracking-[0.3em]
            ">
              04 / SELECTED WORKS
            </span>

            <div className="h-px w-20 bg-[#69352A]" />

            <span className="
              text-[#78675A] text-xs
              tracking-[0.2em] uppercase
            ">
              Projects & Experiments
            </span>
          </div>

          <div className="
            flex flex-col lg:flex-row
            lg:items-end justify-between gap-8
          ">
            <div>
              <h1 className="
                text-5xl sm:text-6xl md:text-8xl
                font-extrabold uppercase
                tracking-[-0.055em]
                leading-[0.95]
                text-[#E5D9C7]
              ">
                Selected
                <br />
                <span className="text-[#B41413]">
                  Works.
                </span>
              </h1>
            </div>

            <div className="max-w-xl">
              <p className="
                text-[#A18F79]
                text-base md:text-lg
                leading-[1.9]
              ">
                A collection of engineering projects exploring
                artificial intelligence, machine learning,
                intelligent automation, and modern software
                development. Each project represents an idea
                transformed into something tangible.
              </p>

              <div className="
                mt-6 flex items-center gap-3
                text-[#C17A61] text-xs
                tracking-[0.2em] uppercase
              ">
                <Sparkles size={15} />
                Research · Engineering · Innovation
              </div>
            </div>
          </div>
        </motion.div>

        {/* PROJECT COUNT */}
        <div className="
          flex justify-between items-center
          py-5 mb-8
          border-y border-[#503126]
        ">
          <span className="
            text-[#A18F79] text-xs
            uppercase tracking-[0.2em]
          ">
            Portfolio / Project Archive
          </span>

          <span className="
            font-mono text-sm text-[#B41413]
          ">
            {String(filteredProjects.length).padStart(2, "0")} PROJECTS
          </span>
        </div>

        {/* FILTERS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="
            flex flex-wrap gap-3
            mb-14 md:mb-20
          "
        >
          {categories.map((cat) => {
            const isActive = filter === cat;

            return (
              <motion.button
                key={cat}
                onClick={() => setFilter(cat)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className={`
                  relative px-5 py-3
                  border text-xs sm:text-sm
                  font-medium tracking-wide
                  transition-all duration-300

                  ${isActive
                    ? "border-[#A20C0E] bg-[#A20C0E]/15 text-[#E5D9C7]"
                    : "border-[#503126] bg-[#1C100C]/50 text-[#A18F79] hover:border-[#A20C0E] hover:text-[#E5D9C7]"
                  }
                `}
              >
                {cat === "all" ? "All Projects" : cat}

                {isActive && (
                  <motion.div
                    layoutId="project-filter"
                    className="
                      absolute bottom-0 left-0
                      h-[2px] w-full bg-[#D21B17]
                    "
                  />
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* PROJECT GRID */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="
              grid grid-cols-1 md:grid-cols-2
              gap-x-8 gap-y-16
            "
          >
            {filteredProjects.map((project, index) => {
              const originalIndex = projects.indexOf(project);

              return (
                <motion.article
                  key={project.title}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{
                    delay: index * 0.08,
                    duration: 0.5,
                  }}
                  className="group relative"
                >

                  {/* PROJECT IMAGE */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="
                      block relative overflow-hidden
                      aspect-[16/10]
                      bg-[#1C100C]
                      border border-[#503126]
                      group-hover:border-[#A20C0E]
                      transition-colors duration-500
                    "
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="
                        w-full h-full object-cover
                        transition-transform duration-700
                        group-hover:scale-[1.05]
                      "
                    />

                    {/* CINEMATIC OVERLAY */}
                    <div className="
                      absolute inset-0
                      bg-gradient-to-t
                      from-[#110907]/90
                      via-[#110907]/10
                      to-[#110907]/10
                    " />

                    {/* TOP META */}
                    <div className="
                      absolute top-5 left-5 right-5
                      flex justify-between items-center
                    ">
                      <span className="
                        font-mono text-xs
                        tracking-widest text-[#E5D9C7]
                        bg-[#110907]/80
                        border border-[#79503B]/60
                        backdrop-blur-md
                        px-4 py-2
                      ">
                        PROJECT / {String(originalIndex + 1).padStart(2, "0")}
                      </span>

                      <span className="
                        flex items-center gap-2
                        bg-[#110907]/80
                        backdrop-blur-md
                        border border-[#79503B]/60
                        px-3 py-2
                        text-[#D7A48A] text-xs
                      ">
                        {project.icon}
                        {project.category}
                      </span>
                    </div>

                    {/* IMAGE FOOTER */}
                    <div className="
                      absolute bottom-5 left-5 right-5
                      flex justify-between items-end
                    ">
                      <span className="
                        text-[#E5D9C7]
                        font-semibold text-lg md:text-xl
                      ">
                        {project.title}
                      </span>

                      <div className="
                        w-11 h-11 shrink-0
                        flex items-center justify-center
                        bg-[#A20C0E]
                        text-[#FFF0E4]
                        transition-colors duration-300
                        group-hover:bg-[#D21B17]
                      ">
                        <ArrowUpRight size={20} />
                      </div>
                    </div>
                  </a>

                  {/* PROJECT DETAILS */}
                  <div className="
                    pt-7 pb-8
                    border-b border-[#503126]
                    group-hover:border-[#A20C0E]
                    transition-colors duration-500
                  ">
                    <div className="
                      flex items-center justify-between
                      mb-5
                    ">
                      <span className="
                        text-[#B41413]
                        font-mono text-xs
                        tracking-[0.2em]
                      ">
                        0{originalIndex + 1} / 04
                      </span>

                      <span className="
                        text-[#78675A]
                        font-mono text-[10px]
                        tracking-widest uppercase
                      ">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="
                      text-xl md:text-2xl
                      font-bold text-[#E5D9C7]
                      mb-4 tracking-tight
                      group-hover:text-[#D8B9A3]
                      transition-colors duration-300
                    ">
                      {project.title}
                    </h3>

                    <p className="
                      text-[#A18F79]
                      text-sm md:text-base
                      leading-[1.9] mb-7
                    ">
                      {project.description}
                    </p>

                    <div className="
                      flex items-center justify-between
                    ">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-3
                          text-[#C17A61]
                          text-sm font-semibold
                          hover:text-[#E5D9C7]
                          transition-colors duration-300
                        "
                      >
                        <FaGithub size={17} />
                        Explore Repository
                        <ArrowUpRight size={15} />
                      </a>

                      <span className="
                        text-[#78675A]
                        text-xs font-mono
                      ">
                        SOURCE CODE
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* EMPTY STATE */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="
              text-center py-24
              border border-[#503126]
            "
          >
            <p className="text-[#A18F79]">
              No projects found in this category.
            </p>
          </motion.div>
        )}

        {/* BOTTOM FOOTER */}
        <div className="
          mt-28 pt-6
          border-t border-[#503126]
          flex justify-between items-center
        ">
          <span className="
            font-mono text-[10px]
            tracking-[0.2em] text-[#78675A]
            uppercase
          ">
            Muhammad Raahim Rizwan
          </span>

          <span className="
            font-mono text-[10px]
            tracking-[0.2em] text-[#B41413]
            uppercase
          ">
            End of Chapter 04
          </span>
        </div>

      </div>
    </section>
  );
};

export default Projects;
