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
      icon: <Code2 className="h-5 w-5" />,
      title: "Data Science & Machine Learning",
      description:
        "Building data-driven solutions and extracting insights using Python, Pandas, Scikit-learn, and TensorFlow.",
    },
    {
      number: "02",
      icon: <BrainCircuit className="h-5 w-5" />,
      title: "AI & Intelligent Systems",
      description:
        "Building AI-powered experiences using TensorFlow, PyTorch, RAG pipelines, and LLM integrations.",
    },
    {
      number: "03",
      icon: <Sparkles className="h-5 w-5" />,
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
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      className="
        relative isolate overflow-hidden
        bg-[#110907]
        px-4 py-16
        sm:px-6 sm:py-20
        lg:px-10 lg:py-24
        xl:px-14
        font-poppins
      "
    >
      {/* CINEMATIC BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="
          absolute inset-0
          bg-[radial-gradient(ellipse_at_80%_20%,rgba(120,25,15,0.13),transparent_55%)]
        " />

        <div className="
          absolute inset-0
          bg-[radial-gradient(ellipse_at_10%_90%,rgba(75,35,20,0.12),transparent_45%)]
        " />

        <div className="
          absolute inset-0 opacity-[0.025]
          bg-[linear-gradient(rgba(220,200,180,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(220,200,180,0.3)_1px,transparent_1px)]
          bg-[size:65px_65px]
        " />

        <div className="
          absolute left-0 top-0 h-px w-full
          bg-gradient-to-r
          from-transparent via-[#7B261C]/50 to-transparent
        " />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">

        {/* SECTION HEADER */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          {/* Chapter label */}
          <div className="
            mb-6 flex items-center gap-3
            sm:mb-8 sm:gap-4
          ">
            <span className="
              shrink-0 font-mono text-[10px]
              tracking-[0.2em] text-[#D21B17]
              sm:text-xs sm:tracking-[0.3em]
            ">
              02 / THE PERSON
            </span>

            <div className="h-px max-w-24 flex-1 bg-[#69352A]" />

            <span className="
              shrink-0 text-[9px] uppercase
              tracking-[0.16em] text-[#78675A]
              sm:text-xs sm:tracking-[0.2em]
            ">
              About Me
            </span>
          </div>

          {/* Main heading */}
          <h1 className="
            max-w-4xl
            text-[2.35rem] font-black uppercase
            leading-[1.02] tracking-[-0.055em]
            text-[#E5D9C7]
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
          ">
            Engineering
            <br />
            Ideas Into
            <br />
            <span className="
              text-transparent bg-clip-text
              bg-gradient-to-r
              from-[#E45B32] via-[#B41413] to-[#E5A34B]
            ">
              Intelligence.
            </span>
          </h1>

          {/* Introduction */}
          <div className="
            mt-6 flex flex-col
            justify-between gap-5
            md:mt-8 md:flex-row
            md:items-end md:gap-8
          ">
            <p className="
              max-w-xl text-sm
              leading-7 text-[#A18F79]
              sm:text-base sm:leading-8
            ">
              I'm an AI engineering enthusiast passionate about creating
              modern, scalable, and visually immersive digital products
              that blend intelligent systems with exceptional user
              experiences.
            </p>

            <div className="
              text-[9px] font-mono uppercase
              leading-5 tracking-[0.16em]
              text-[#78675A]
              sm:text-[10px] sm:tracking-[0.2em]
            ">
              AI ENGINEERING · RESEARCH · DEVELOPMENT
            </div>
          </div>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="
          grid grid-cols-1 items-start
          gap-12
          lg:grid-cols-[1.08fr_0.92fr]
          lg:gap-14
          xl:gap-20
        ">

          {/* LEFT COLUMN */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="min-w-0 space-y-12 sm:space-y-16"
          >

            {/* BACKGROUND */}
            <div className="relative min-w-0">

              <div className="mb-5 flex items-center gap-3 sm:mb-6">
                <span className="h-2 w-2 shrink-0 bg-[#C21817]" />

                <span className="
                  font-mono text-[10px]
                  uppercase tracking-[0.22em]
                  text-[#C21817] sm:text-xs
                ">
                  The Background
                </span>
              </div>

              <h2 className="
                mb-5 text-2xl font-bold
                tracking-tight text-[#E5D9C7]
                sm:mb-6 sm:text-3xl
              ">
                My Background
              </h2>

              <div className="
                space-y-5 border-l border-[#713128]
                pl-4 text-sm leading-7
                text-[#B5A493]
                sm:space-y-6 sm:pl-6
                sm:text-base sm:leading-8
                md:pl-7
              ">
                <p>
                  I'm currently pursuing my undergraduate degree in{" "}
                  <span className="font-semibold text-[#E5D9C7]">
                    Computer Science & IT
                  </span>{" "}
                  at{" "}
                  <span className="font-semibold text-[#D21B17]">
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
                type="button"
                onClick={downloadResume}
                whileHover={{ scale: 1.025, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="
                  group mt-7 inline-flex
                  w-full items-center justify-center
                  gap-3 overflow-hidden
                  bg-[#A80F10] px-5 py-3.5
                  text-xs font-semibold uppercase
                  tracking-[0.12em] text-[#F4E8D8]
                  transition-colors duration-300
                  hover:bg-[#CF1917]
                  sm:mt-8 sm:w-auto sm:px-6
                "
              >
                <Download size={16} />

                <span>Download Resume</span>

                <ArrowUpRight
                  size={16}
                  className="
                    transition-transform duration-300
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                  "
                />
              </motion.button>
            </div>

            {/* EDUCATION */}
            <div className="min-w-0">

              <div className="mb-5 flex items-center gap-3 sm:mb-6">
                <span className="h-2 w-2 shrink-0 bg-[#C21817]" />

                <span className="
                  font-mono text-[10px]
                  uppercase tracking-[0.22em]
                  text-[#C21817] sm:text-xs
                ">
                  Academic Journey
                </span>
              </div>

              {education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65 }}
                  className="
                    relative border-t border-[#503126]
                    pt-5 sm:pt-7
                  "
                >
                  {/* Education metadata */}
                  <div className="
                    mb-5 flex flex-wrap
                    items-center justify-between gap-3
                  ">
                    <div className="flex items-center gap-2.5">
                      <GraduationCap
                        size={20}
                        className="shrink-0 text-[#C21817]"
                      />

                      <span className="
                        text-[9px] font-mono
                        uppercase tracking-[0.14em]
                        text-[#A18F79] sm:text-[10px]
                        sm:tracking-[0.18em]
                      ">
                        Undergraduate Education
                      </span>
                    </div>

                    <span className="
                      whitespace-nowrap font-mono
                      text-[10px] text-[#C21817]
                      sm:text-xs
                    ">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="
                    mb-3 text-lg font-bold
                    leading-snug tracking-tight
                    text-[#E5D9C7]
                    sm:text-xl
                  ">
                    {edu.degree}
                  </h3>

                  <p className="
                    mb-3 text-sm font-medium
                    leading-relaxed text-[#C17A61]
                    sm:text-base
                  ">
                    {edu.school}
                  </p>

                  <p className="
                    text-xs leading-6
                    text-[#A18F79] sm:text-sm
                    sm:leading-7
                  ">
                    {edu.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN - EXPERTISE */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.75 }}
            className="min-w-0"
          >
            <div className="mb-5 flex items-center gap-3 sm:mb-6">
              <span className="h-2 w-2 shrink-0 bg-[#C21817]" />

              <span className="
                font-mono text-[10px]
                uppercase tracking-[0.22em]
                text-[#C21817] sm:text-xs
              ">
                Areas of Expertise
              </span>
            </div>

            <div className="space-y-0">
              {highlights.map((highlight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: idx * 0.1,
                    duration: 0.6,
                  }}
                  whileHover={{ x: 4 }}
                  className="
                    group relative border-t
                    border-[#503126] py-6
                    transition-colors duration-300
                    hover:border-[#A20C0E]
                    sm:py-7
                  "
                >
                  {/* Card top */}
                  <div className="
                    mb-5 flex items-center
                    justify-between
                  ">
                    <span className="
                      font-mono text-[10px]
                      tracking-[0.16em] text-[#B41413]
                    ">
                      {highlight.number} / 03
                    </span>

                    <div className="
                      text-[#8A5948]
                      transition-colors duration-300
                      group-hover:text-[#E45B32]
                    ">
                      {highlight.icon}
                    </div>
                  </div>

                  {/* Card content */}
                  <h3 className="
                    mb-3 text-lg font-bold
                    leading-snug tracking-tight
                    text-[#E5D9C7]
                    transition-colors duration-300
                    group-hover:text-[#D8B9A3]
                    sm:text-xl
                  ">
                    {highlight.title}
                  </h3>

                  <p className="
                    max-w-lg text-xs
                    leading-6 text-[#A18F79]
                    sm:text-sm sm:leading-7
                  ">
                    {highlight.description}
                  </p>

                  {/* Hover accent */}
                  <div className="
                    absolute bottom-0 left-0
                    h-px w-0 bg-[#C21817]
                    transition-all duration-500
                    group-hover:w-full
                  " />
                </motion.div>
              ))}
            </div>

            {/* DECORATIVE FOOTER */}
            <div className="
              mt-7 flex items-center
              justify-between gap-3
              border-t border-[#503126]
              pt-5
            ">
              <span className="
                font-mono text-[9px]
                uppercase tracking-[0.2em]
                text-[#78675A]
              ">
                Always Building
              </span>

              <span className="
                font-mono text-[10px]
                tracking-wider text-[#C21817]
              ">
                EST. 2023
              </span>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM DECORATIVE LINE */}
        <div className="
          mt-14 flex flex-col
          items-start justify-between gap-3
          border-t border-[#503126]
          pt-5 sm:mt-20
          sm:flex-row sm:items-center
        ">
          <span className="
            font-mono text-[9px]
            uppercase tracking-[0.16em]
            text-[#78675A] sm:tracking-[0.2em]
          ">
            Muhammad Raahim Rizwan
          </span>

          <span className="
            font-mono text-[9px]
            uppercase tracking-[0.16em]
            text-[#B41413] sm:tracking-[0.2em]
          ">
            End of Chapter 02
          </span>
        </div>
      </div>
    </section>
  );
};

export default About;