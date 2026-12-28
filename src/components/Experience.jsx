import React from "react";
import { motion } from "framer-motion";

import {
  Code2,
  Briefcase,
  BookOpen,
  Sparkles,
  BrainCircuit,
  Layers3,
  Microscope,
  Workflow,
  ChartNoAxesCombined,
  Network,
} from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      icon: <Microscope className="w-5 h-5" />,
      title: "Research Assistant (AI/Data Science)",
      company: "NED University (Department of CSIT)",
      period: "Aug 2026 — Present",
      description:
        "Contributing to an interdisciplinary research project investigating the impact of environmental pollution on cognitive and neurological outcomes in urban Pakistan.",
      skills: [
        "Research Skills",
        "Qualitative & Quantitative Analysis",
        "Environmental Data Analysis",
        "GIS Mapping",
        "Statistical Modeling",
        "Data Science",
      ],
    },
    {
      icon: <Workflow className="w-5 h-5" />,
      title: "Generative AI Intern",
      company: "Neurofive Solutions",
      period: "Jul 2026 — Aug 2026",
      description:
        "Built AI automation workflows using n8n, integrating Gemini, APIs, Gmail, and Google Sheets to automate practical business processes.",
      skills: [
        "N8N",
        "Prompt Engineering",
        "Context Engineering",
        "CoT Prompting",
        "LLMs",
        "Data Science",
      ],
    },
    {
      icon: <ChartNoAxesCombined className="w-5 h-5" />,
      title: "Data Science Intern",
      company: "10Pearls Pakistan",
      period: "Dec 2025 — Mar 2026",
      description:
        "Developed an AI-powered Air Quality Index (AQI) prediction system for Karachi, leveraging machine learning models and CI/CD pipelines to enable automated, scalable, and reliable deployment.",
      skills: [
        "Streamlit",
        "Github",
        "CI/CD",
        "Data Science",
        "Machine Learning",
        "Software Development",
      ],
    },
    {
      icon: <Network className="w-5 h-5" />,
      title: "AI Engineering Intern",
      company: "NED University (Department of CSIT)",
      period: "Jul 2025 — Aug 2025",
      description:
        "Developed a retrieval-augmented generation (RAG) chatbot for NED University, applying modern AI techniques to enable intelligent, context-aware academic assistance.",
      skills: [
        "TensorFlow",
        "PyTorch",
        "Chatbots",
        "RAG",
        "LLMs",
        "Software Development",
      ],
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "Data Science Student",
      company: "NED University (Department of CSIT)",
      period: "2023 — Present",
      description:
        "Pursuing undergraduate studies focused on AI Engineering, software architecture, algorithms, and modern application development.",
      skills: [
        "Algorithms",
        "System Design",
        "Web Development",
      ],
    },
  ];

  const skills = [
    {
      category: "Languages",
      icon: <Code2 size={19} />,
      items: ["Python", "JavaScript", "SQL", "Java"],
    },
    {
      category: "Frontend",
      icon: <Layers3 size={19} />,
      items: [
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "Material UI",
      ],
    },
    {
      category: "Backend",
      icon: <Briefcase size={19} />,
      items: ["Node.js", "Express", "FastAPI", "MongoDB"],
    },
    {
      category: "ML / AI",
      icon: <BrainCircuit size={19} />,
      items: [
        "TensorFlow",
        "PyTorch",
        "Scikit-Learn",
        "Pandas",
      ],
    },
    {
      category: "Tools",
      icon: <Sparkles size={19} />,
      items: [
        "Docker",
        "Git",
        "GitHub Actions",
        "Streamlit",
      ],
    },
    {
      category: "Concepts",
      icon: <BookOpen size={19} />,
      items: [
        "RAG",
        "MLOps",
        "System Design",
        "CI/CD",
      ],
    },
  ];

  const reveal = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section
      id="experience"
      className="
        relative min-h-screen overflow-hidden
        bg-[#110907] px-6 py-28 md:px-12 md:py-36
        font-poppins
      "
    >
      {/* BACKGROUND ATMOSPHERE */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        <div className="
          absolute top-[5%] right-[-10%]
          w-[550px] h-[550px]
          rounded-full bg-[#8F2117]/10 blur-[150px]
        " />

        <div className="
          absolute bottom-[10%] left-[-15%]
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
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20 md:mb-28"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="
              text-[#D21B17] font-mono text-xs
              tracking-[0.3em]
            ">
              03 / THE JOURNEY
            </span>

            <div className="h-px w-20 bg-[#69352A]" />

            <span className="
              text-[#78675A] text-xs
              tracking-[0.2em] uppercase
            ">
              Experience & Expertise
            </span>
          </div>

          <h1 className="
            text-5xl sm:text-6xl md:text-8xl
            font-extrabold uppercase
            tracking-[-0.055em]
            leading-[0.95]
            text-[#E5D9C7]
          ">
            Experience
            <br />
            Meets
            <br />
            <span className="text-[#B41413]">
              Expertise.
            </span>
          </h1>

          <div className="
            mt-9 flex flex-col md:flex-row
            md:items-end justify-between gap-8
          ">
            <p className="
              max-w-2xl text-[#A18F79]
              text-base md:text-lg
              leading-[1.9]
            ">
              My journey through software engineering, artificial
              intelligence, and data science — driven by curiosity,
              practical experience, and the ambition to build
              intelligent systems.
            </p>

            <span className="
              text-[#78675A] font-mono text-xs
              tracking-widest uppercase whitespace-nowrap
            ">
              LEARN · BUILD · EVOLVE
            </span>
          </div>
        </motion.div>

        {/* EXPERIENCE SECTION */}
        <div className="
          grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr]
          gap-14 lg:gap-20 mb-32
        ">

          {/* LEFT: CAREER TIMELINE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-10">
              <span className="w-2 h-2 bg-[#C21817]" />

              <span className="
                text-[#C21817] font-mono
                text-xs tracking-[0.25em] uppercase
              ">
                Career Progression
              </span>
            </div>

            <h2 className="
              text-3xl md:text-4xl
              font-bold text-[#E5D9C7]
              tracking-tight mb-12
            ">
              The Journey
            </h2>

            <div className="relative pl-1">

              {/* TIMELINE LINE */}
              <div className="
                absolute left-[17px] top-4 bottom-5
                w-px bg-gradient-to-b
                from-[#B41413] via-[#69352A] to-transparent
              " />

              <div className="space-y-14">
                {experiences.map((exp, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: idx * 0.15,
                      duration: 0.6,
                    }}
                    className="relative pl-14"
                  >
                    {/* TIMELINE NODE */}
                    <div className="
                      absolute left-0 top-0
                      w-9 h-9 flex items-center justify-center
                      rounded-full
                      border border-[#8C382A]
                      bg-[#1C100C]
                      text-[#D21B17]
                      z-10
                    ">
                      {exp.icon}
                    </div>

                    <span className="
                      block text-[#C17A61]
                      font-mono text-xs
                      tracking-wider mb-3
                    ">
                      {exp.period}
                    </span>

                    <h3 className="
                      text-lg md:text-xl
                      font-bold text-[#E5D9C7]
                      mb-2 leading-snug
                    ">
                      {exp.title}
                    </h3>

                    <p className="
                      text-[#A18F79]
                      text-sm leading-relaxed
                    ">
                      {exp.company}
                    </p>

                    <div className="
                      mt-5 h-px w-12 bg-[#69352A]
                    " />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: EXPERIENCE DETAILS */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <span className="w-2 h-2 bg-[#C21817]" />

              <span className="
                text-[#C21817] font-mono
                text-xs tracking-[0.25em] uppercase
              ">
                Professional Experience
              </span>
            </div>

            <div className="space-y-0">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: idx * 0.12,
                    duration: 0.7,
                  }}
                  className="
                    group relative
                    border-t border-[#503126]
                    py-9 md:py-10
                    transition-colors duration-300
                    hover:border-[#A20C0E]
                  "
                >
                  {/* CARD TOP */}
                  <div className="
                    flex flex-col md:flex-row
                    md:items-start md:justify-between
                    gap-5 mb-6
                  ">
                    <div className="flex items-start gap-4">

                      <div className="
                        flex items-center justify-center
                        w-12 h-12 shrink-0
                        bg-[#29150F]
                        border border-[#69352A]
                        text-[#D21B17]
                        transition-all duration-300
                        group-hover:bg-[#A20C0E]
                        group-hover:text-[#FFF0E4]
                        group-hover:border-[#A20C0E]
                      ">
                        {exp.icon}
                      </div>

                      <div>
                        <h3 className="
                          text-xl md:text-2xl
                          font-bold text-[#E5D9C7]
                          tracking-tight
                          group-hover:text-[#D8B9A3]
                          transition-colors
                        ">
                          {exp.title}
                        </h3>

                        <p className="
                          text-[#C17A61]
                          text-sm font-medium mt-2
                        ">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <span className="
                      text-[#A18F79]
                      font-mono text-xs
                      tracking-wide
                      border border-[#503126]
                      px-3 py-2 w-fit
                      whitespace-nowrap
                    ">
                      {exp.period}
                    </span>
                  </div>

                  {/* DESCRIPTION */}
                  <p className="
                    text-[#A18F79]
                    text-sm md:text-base
                    leading-[1.9]
                    mb-7
                  ">
                    {exp.description}
                  </p>

                  {/* SKILLS */}
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="
                          px-3 py-2
                          bg-[#24140F]
                          border border-[#503126]
                          text-[#C5AD98]
                          text-xs font-medium
                          transition-all duration-300
                          hover:border-[#A20C0E]
                          hover:text-[#E5D9C7]
                        "
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* HOVER ACCENT */}
                  <div className="
                    absolute bottom-0 left-0
                    h-px w-0
                    bg-[#C21817]
                    group-hover:w-full
                    transition-all duration-500
                  " />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* TECHNICAL SKILLS */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          {/* SKILLS HEADER */}
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2 h-2 bg-[#C21817]" />

              <span className="
                text-[#C21817] font-mono
                text-xs tracking-[0.25em] uppercase
              ">
                Technical Arsenal
              </span>
            </div>

            <h2 className="
              text-4xl md:text-6xl
              font-extrabold text-[#E5D9C7]
              uppercase tracking-[-0.05em]
              leading-tight
            ">
              Tools of the
              <span className="text-[#B41413]"> Trade.</span>
            </h2>

            <p className="
              text-[#A18F79]
              max-w-2xl mt-6
              text-sm md:text-base
              leading-relaxed
            ">
              Technologies, frameworks, and engineering concepts
              I work with to develop intelligent systems and
              modern software applications.
            </p>
          </div>

          {/* SKILLS GRID */}
          <div className="
            grid grid-cols-1 sm:grid-cols-2
            lg:grid-cols-3 gap-0
            border-l border-t border-[#503126]
          ">
            {skills.map((skillGroup, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: idx * 0.08,
                  duration: 0.6,
                }}
                className="
                  group relative
                  border-r border-b border-[#503126]
                  bg-[#1C100C]/60
                  p-7 md:p-8
                  transition-all duration-300
                  hover:bg-[#25120D]
                "
              >
                {/* TOP ACCENT */}
                <div className="
                  absolute top-0 left-0
                  w-0 h-[2px]
                  bg-[#C21817]
                  group-hover:w-full
                  transition-all duration-500
                " />

                {/* CATEGORY HEADER */}
                <div className="
                  flex items-center gap-4 mb-8
                ">
                  <div className="
                    w-11 h-11
                    flex items-center justify-center
                    bg-[#29150F]
                    border border-[#69352A]
                    text-[#D21B17]
                    transition-all duration-300
                    group-hover:bg-[#A20C0E]
                    group-hover:text-[#FFF0E4]
                  ">
                    {skillGroup.icon}
                  </div>

                  <div>
                    <span className="
                      block text-[#78675A]
                      font-mono text-[10px]
                      tracking-[0.2em] mb-1
                    ">
                      CATEGORY 0{idx + 1}
                    </span>

                    <h3 className="
                      text-lg font-bold
                      text-[#E5D9C7]
                    ">
                      {skillGroup.category}
                    </h3>
                  </div>
                </div>

                {/* SKILL LIST */}
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, i) => (
                    <span
                      key={i}
                      className="
                        px-3 py-2
                        border border-[#503126]
                        text-[#B5A493]
                        text-xs font-medium
                        transition-all duration-300
                        hover:border-[#A20C0E]
                        hover:text-[#E5D9C7]
                        hover:bg-[#A20C0E]/10
                      "
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* SECTION FOOTER */}
        <div className="
          mt-24 pt-6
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
            End of Chapter 03
          </span>
        </div>

      </div>
    </section>
  );
};

export default Experience;
