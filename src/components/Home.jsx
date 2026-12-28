import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  ExternalLink,
  ChevronDown,
  Sparkles,
  Code2,
  BrainCircuit,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

const Home = () => {
  const [visitorName, setVisitorName] = useState("");

  useEffect(() => {
    const name = localStorage.getItem("portfolio-visitor-name");
    if (name) setVisitorName(name);
  }, []);

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Stanford_Raahim_Resume.pdf";
    link.download = "Stanford_Raahim_Resume.pdf";
    link.click();
  };

  const techStack = [
    "Python",
    "React",
    "JavaScript",
    "TensorFlow",
    "Docker",
    "FastAPI",
    "MongoDB",
    "Tailwind CSS",
  ];

  const highlights = [
    {
      icon: <BrainCircuit size={19} />,
      title: "AI Engineering",
      desc: "Machine learning pipelines, RAG systems & intelligent automation.",
    },
    {
      icon: <Code2 size={19} />,
      title: "Full Stack Development",
      desc: "Scalable modern applications with elegant UI architecture.",
    },
    {
      icon: <Rocket size={19} />,
      title: "Production Ready",
      desc: "Deploying polished digital experiences focused on performance.",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#110907] px-6 py-32 md:px-12 flex items-center font-poppins"
    >
      {/* CINEMATIC BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(120,25,15,0.18),transparent_55%)]" />

        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#71301D]/10 blur-[150px]" />

        <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(rgba(220,200,180,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(220,200,180,0.3)_1px,transparent_1px)] bg-[size:80px_80px]" />

        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#A20C0E]/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">

          {/* LEFT SIDE */}
          <div className="space-y-10">

            {/* AVAILABILITY */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-3 border border-[#80352B]/50 bg-[#28130F]/60 px-5 py-3"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#E21B17] opacity-60 animate-ping" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E21B17]" />
              </span>

              <span className="text-sm font-medium tracking-wide text-[#D4BDA9]">
                Available for opportunities
              </span>
            </motion.div>

            {/* HERO TITLE */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.8 }}
              >
                <p className="text-[#A18F79] text-sm md:text-base font-medium tracking-[0.18em] uppercase mb-5">
                  Hello, I'm Muhammad
                </p>

                <h1 className="text-6xl sm:text-7xl md:text-8xl xl:text-9xl font-extrabold tracking-[-0.065em] leading-[0.95] text-[#E5D9C7]">
                  RAAHIM
                  <br />
                  <span className="text-[#B41413]">
                    RIZWAN.
                  </span>
                </h1>
              </motion.div>

              {visitorName && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="inline-flex items-center gap-2 text-[#C17A61] text-sm"
                >
                  <Sparkles size={16} />
                  Welcome back,{" "}
                  <span className="font-semibold text-[#E5D9C7]">
                    {visitorName}
                  </span>
                </motion.div>
              )}

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="max-w-2xl text-base md:text-lg text-[#A18F79] leading-[1.9] font-normal"
              >
                AI Engineering enthusiast focused on building scalable
                machine learning systems, modern web applications, and
                immersive digital experiences that blend performance
                with elegant design.
              </motion.p>
            </div>

            {/* CTA BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                onClick={downloadResume}
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 px-7 py-4 bg-[#A20C0E] hover:bg-[#C21817] text-[#F5E9DB] font-semibold text-sm tracking-wide transition-colors duration-300"
              >
                <Download size={19} />
                Download Resume
                <ArrowUpRight size={17} />
              </motion.button>

              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 px-7 py-4 border border-[#604033] text-[#E5D9C7] font-medium text-sm tracking-wide hover:border-[#B41413] hover:text-[#D21B17] transition-all duration-300"
              >
                View Projects
                <ExternalLink size={17} />
              </motion.a>
            </motion.div>

            {/* TECH STACK */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="space-y-5 pt-4"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[#A18F79] font-semibold">
                Technologies I Work With
              </p>

              <div className="flex flex-wrap gap-3">
                {techStack.map((tech, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -3 }}
                    className="px-4 py-2 border border-[#503126] bg-[#1C100C]/80 text-[#C5AD98] text-xs md:text-sm font-medium tracking-wide hover:border-[#A20C0E] hover:text-[#E5D9C7] transition-all duration-300"
                  >
                    {tech}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="relative overflow-hidden border border-[#59372A] bg-[#1C100C] p-7 md:p-9">

              {/* ATMOSPHERIC LIGHT */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(162,12,14,0.15),transparent_65%)] pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center text-center space-y-7">

                {/* PROFILE IMAGE */}
                <div className="relative w-48 h-48 md:w-56 md:h-56">

                  <div className="absolute inset-0 rounded-full border border-[#A20C0E]/70" />

                  <div className="absolute inset-2 rounded-full border border-[#79503B]/60" />

                  <div className="absolute inset-4 rounded-full overflow-hidden border border-[#80503C]">
                    <img
                      src="/images/king_raahim_portfolio.png"
                      alt="Muhammad Raahim Rizwan"
                      className="w-full h-full object-cover scale-100"
                    />
                  </div>
                </div>

                {/* NAME */}
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#E5D9C7] tracking-tight">
                    Muhammad Raahim Rizwan
                  </h3>

                  <p className="text-sm text-[#C17A61] mt-2 font-medium tracking-wide">
                    AI Engineer · Data Scientist · Full Stack Developer
                  </p>
                </div>

                <div className="w-full h-px bg-[#503126]" />

                {/* HIGHLIGHTS */}
                <div className="w-full text-left space-y-0">
                  {highlights.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + idx * 0.15 }}
                      className="flex gap-4 py-5 border-b border-[#503126] last:border-0 group"
                    >
                      <div className="text-[#C21817] mt-1 group-hover:scale-110 transition-transform">
                        {item.icon}
                      </div>

                      <div>
                        <h4 className="text-[#E5D9C7] font-semibold text-sm md:text-base mb-1">
                          {item.title}
                        </h4>

                        <p className="text-[#A18F79] text-xs md:text-sm leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* FOOTER */}
                <div className="flex justify-between w-full items-center pt-2">
                  <span className="text-[10px] text-[#78675A] tracking-[0.2em] uppercase">
                    Building Intelligent Systems
                  </span>

                  <span className="text-xs text-[#B41413] font-semibold">
                    2026 — ∞
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="flex items-center justify-center p-3 border border-[#503126] text-[#A18F79] hover:text-[#D21B17] hover:border-[#A20C0E] transition-all"
        >
          <ChevronDown className="w-5 h-5" />
        </a>
      </motion.div>
    </section>
  );
};

export default Home;
