import React from "react";
import { motion } from "framer-motion";
import {
  Download,
  Code2,
  Sparkles,
  BrainCircuit,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";

const About = () => {
  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Muhammad_Raahim_Rizwan_Resume.pdf";
    link.download = "Muhammad_Raahim_Rizwan_Resume.pdf";
    link.click();
  };

  const highlights = [
    {
      number: "01",
      icon: <Code2 className="w-5 h-5" />,
      title: "Data Science & Machine Learning",
      description:
        "Building data-driven solutions and extracting insights using Python, Pandas, Scikit-learn, and TensorFlow.",
    },
    {
      number: "02",
      icon: <BrainCircuit className="w-5 h-5" />,
      title: "AI & Intelligent Systems",
      description:
        "Building AI-powered experiences using TensorFlow, PyTorch, RAG pipelines, and LLM integrations.",
    },
    {
      number: "03",
      icon: <Sparkles className="w-5 h-5" />,
      title: "Creative Problem Solving",
      description:
        "Combining engineering precision with creative thinking to design impactful digital experiences.",
    },
  ];

  const education = [
    {
      degree:
        "Bachelors in Computer Science (Specialization in Data Science)",
      school: "NED University of Engineering & Technology",
      period: "2023 — 2027",
      details:
        "Focused on AI Engineering, LLMs and Building Intelligent Agentic Systems.",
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
      id="about"
      className="relative min-h-screen overflow-hidden bg-[#110907] px-6 py-28 md:px-12 md:py-36"
    >
      {/* CINEMATIC BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(120,25,15,0.13),transparent_55%)]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_90%,rgba(75,35,20,0.12),transparent_45%)]" />

        <div className="absolute inset-0 opacity-[0.035] bg-[linear-gradient(rgba(220,200,180,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(220,200,180,0.3)_1px,transparent_1px)] bg-[size:80px_80px]" />

        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#7B261C]/40 to-transparent" />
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
            <span className="text-[#D21B17] font-mono text-xs tracking-[0.3em]">
              02 / THE PERSON
            </span>

            <div className="h-px flex-1 max-w-24 bg-[#69352A]" />

            <span className="text-[#78675A] text-xs tracking-[0.2em] uppercase">
              About Me
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-[-0.055em] leading-[0.9] text-[#E5D9C7]">
            Engineering
            <br />
            Ideas Into
            <br />
            <span className="text-[#B41413]">
              Intelligence.
            </span>
          </h1>

          <div className="mt-9 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <p className="max-w-xl text-[#A18F79] text-base md:text-lg leading-relaxed">
              I'm an AI engineering enthusiast passionate about creating
              modern, scalable, and visually immersive digital products
              that blend intelligent systems with exceptional user
              experiences.
            </p>

            <div className="text-[#78675A] font-mono text-xs tracking-widest uppercase whitespace-nowrap">
              AI ENGINEERING · RESEARCH · DEVELOPMENT
            </div>
          </div>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-16 lg:gap-20 items-start">

          {/* LEFT COLUMN */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-16"
          >

            {/* BACKGROUND */}
            <div className="relative">
              <div className="flex items-center gap-3 mb-8">
                <span className="w-2 h-2 bg-[#C21817]" />
                <span className="text-[#C21817] font-mono text-xs tracking-[0.25em] uppercase">
                  The Background
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-[#E5D9C7] tracking-tight mb-8">
                My Background
              </h2>

              <div className="border-l border-[#713128] pl-6 md:pl-8 space-y-7 text-[#B5A493] text-base md:text-lg leading-[1.9]">

                <p>
                  I'm currently pursuing my undergraduate degree in{" "}
                  <span className="text-[#E5D9C7] font-semibold">
                    Computer Science & IT
                  </span>{" "}
                  at{" "}
                  <span className="text-[#D21B17] font-semibold">
                    NED University of Engineering & Technology
                  </span>
                  , specializing in AI Engineering and intelligent
                  software systems.
                </p>

                <p>
                  My work focuses on bridging the gap between artificial
                  intelligence and modern digital experiences — building
                  scalable applications, AI-powered tools, and visually
                  immersive interfaces that solve real-world problems.
                </p>

                <p>
                  Whether it's engineering machine learning pipelines,
                  architecting backend systems, or designing cinematic
                  front-end experiences, I approach every project with
                  both technical depth and creative precision.
                </p>
              </div>

              {/* RESUME BUTTON */}
              <motion.button
                onClick={downloadResume}
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.97 }}
                className="group relative mt-10 inline-flex items-center gap-4 overflow-hidden bg-[#A80F10] px-7 py-4 text-[#F4E8D8] font-semibold uppercase tracking-wider text-sm transition-colors duration-300 hover:bg-[#CF1917]"
              >
                <Download size={18} />

                <span>Download Resume</span>

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </motion.button>
            </div>

            {/* EDUCATION */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <span className="w-2 h-2 bg-[#C21817]" />
                <span className="text-[#C21817] font-mono text-xs tracking-[0.25em] uppercase">
                  Academic Journey
                </span>
              </div>

              {education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="relative border-t border-[#503126] pt-8"
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <GraduationCap
                        size={23}
                        className="text-[#C21817] shrink-0"
                      />

                      <span className="text-[#A18F79] font-mono text-xs tracking-widest uppercase">
                        Undergraduate Education
                      </span>
                    </div>

                    <span className="text-[#C21817] font-mono text-xs whitespace-nowrap">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-[#E5D9C7] leading-snug mb-3">
                    {edu.degree}
                  </h3>

                  <p className="text-[#C17A61] font-medium mb-4">
                    {edu.school}
                  </p>

                  <p className="text-[#A18F79] leading-relaxed text-sm md:text-base">
                    {edu.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN - EXPERTISE */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2 h-2 bg-[#C21817]" />

              <span className="text-[#C21817] font-mono text-xs tracking-[0.25em] uppercase">
                Areas of Expertise
              </span>
            </div>

            <div className="space-y-0">
              {highlights.map((highlight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: idx * 0.12,
                    duration: 0.65,
                  }}
                  whileHover={{ x: 5 }}
                  className="group relative border-t border-[#503126] py-9 transition-colors duration-300 hover:border-[#A20C0E]"
                >
                  <div className="flex items-center justify-between mb-7">
                    <span className="font-mono text-xs tracking-widest text-[#B41413]">
                      {highlight.number} / 03
                    </span>

                    <div className="text-[#8A5948] group-hover:text-[#E21B17] transition-colors duration-300">
                      {highlight.icon}
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-[#E5D9C7] mb-4 tracking-tight group-hover:text-[#D8B9A3] transition-colors">
                    {highlight.title}
                  </h3>

                  <p className="text-[#A18F79] leading-relaxed text-sm md:text-base max-w-lg">
                    {highlight.description}
                  </p>

                  <div className="absolute bottom-0 left-0 w-0 h-px bg-[#C21817] group-hover:w-full transition-all duration-500" />
                </motion.div>
              ))}
            </div>

            {/* DECORATIVE FOOTER */}
            <div className="mt-12 pt-6 border-t border-[#503126] flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#78675A] uppercase">
                Always Building
              </span>

              <span className="font-mono text-xs text-[#C21817]">
                EST. 2023
              </span>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM DECORATIVE LINE */}
        <div className="mt-28 border-t border-[#503126] pt-6 flex justify-between items-center">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#78675A] uppercase">
            Muhammad Raahim Rizwan
          </span>

          <span className="font-mono text-[10px] tracking-[0.2em] text-[#B41413] uppercase">
            End of Chapter 02
          </span>
        </div>
      </div>
    </section>
  );
};

export default About;
