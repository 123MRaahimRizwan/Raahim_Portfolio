import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAudio } from "../contexts/AudioContext";
import {
  Sparkles,
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Volume2,
  Code2,
  BrainCircuit,
} from "lucide-react";

const EntryScreen = ({ onEnter }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedType, setSelectedType] = useState(null);

  const { startMusic } = useAudio();

  const handleEntry = (visitorType) => {
    if (isSubmitting) return;

    setSelectedType(visitorType);
    setIsSubmitting(true);

    localStorage.setItem("portfolio-visitor-type", visitorType);

    if (visitorType === "student") {
      startMusic();
    }

    setTimeout(() => {
      onEnter();
    }, 3000);
  };

  const visitorOptions = [
    {
      id: "recruiter",
      number: "01",
      label: "THE PROFESSIONAL",
      title: "I'm a Recruiter",
      description:
        "Explore my experience, technical expertise, engineering projects, and the impact behind my work.",
      detail: "Experience · Projects · Skills",
      icon: BriefcaseBusiness,
      color: "#E45B32",
      glow: "rgba(228, 91, 50, 0.20)",
      border: "rgba(228, 91, 50, 0.45)",
      gradient: "from-[#E45B32]/20 via-[#A20C0E]/10 to-transparent",
    },
    {
      id: "student",
      number: "02",
      label: "THE EXPLORER",
      title: "I'm a Student",
      description:
        "Step into my world of artificial intelligence, creative experiments, technology, and continuous learning.",
      detail: "AI · Technology · Discovery",
      icon: GraduationCap,
      color: "#E5A34B",
      glow: "rgba(229, 163, 75, 0.18)",
      border: "rgba(229, 163, 75, 0.45)",
      gradient: "from-[#E5A34B]/20 via-[#C17A61]/10 to-transparent",
    },
  ];

  return (
    <AnimatePresence mode="wait">
      {!isSubmitting ? (
        <motion.div
          key="entry"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="
            fixed inset-0 z-50
            flex items-center justify-center
            overflow-y-auto
            bg-[#110907]
            px-5 py-8
            font-poppins
          "
        >
          {/* BACKGROUND */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{
                x: [0, 40, -20, 0],
                y: [0, -25, 20, 0],
                scale: [1, 1.12, 0.95, 1],
              }}
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute -top-40 -right-32
                h-[500px] w-[500px]
                rounded-full
                bg-[#B41413]/20
                blur-[140px]
              "
            />

            <motion.div
              animate={{
                x: [0, -35, 25, 0],
                y: [0, 30, -15, 0],
                scale: [1, 0.9, 1.15, 1],
              }}
              transition={{
                duration: 19,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute -bottom-48 -left-40
                h-[550px] w-[550px]
                rounded-full
                bg-[#B85A27]/15
                blur-[150px]
              "
            />

            <div className="
              absolute top-[35%] left-[40%]
              h-[300px] w-[300px]
              rounded-full
              bg-[#E5A34B]/[0.07]
              blur-[120px]
            " />

            <div className="
              absolute inset-0
              opacity-[0.035]
              bg-[linear-gradient(rgba(229,217,199,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(229,217,199,0.5)_1px,transparent_1px)]
              bg-[size:65px_65px]
            " />

            <div className="
              absolute inset-0
              bg-[radial-gradient(ellipse_at_center,transparent_15%,#110907_100%)]
            " />

            <div className="
              absolute top-0 left-0 h-px w-full
              bg-gradient-to-r
              from-transparent via-[#C21817]/70 to-transparent
            " />

            <div className="
              absolute bottom-0 left-0 h-px w-full
              bg-gradient-to-r
              from-transparent via-[#B85A27]/50 to-transparent
            " />
          </div>

          {/* MAIN CONTENT */}
          <main className="
            relative z-10
            mx-auto w-full max-w-5xl
            py-5
          ">
            {/* TOP LABEL */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="
                mb-8
                flex flex-col sm:flex-row
                items-center justify-between
                gap-4
              "
            >
              <div className="flex items-center gap-3">
                <div className="
                  flex h-9 w-9 items-center justify-center
                  border border-[#A20C0E]/50
                  bg-[#A20C0E]/10
                  text-[#E45B32]
                ">
                  <Code2 size={18} />
                </div>

                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#E5D9C7]">
                    RAAHIM RIZWAN
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#A18F79]">
                    AI · Engineering · Innovation
                  </p>
                </div>
              </div>

              <div className="
                flex items-center gap-2
                border border-[#503126]
                bg-[#1C100C]/70
                px-4 py-2
              ">
                <span className="relative flex h-2 w-2">
                  <span className="
                    absolute inline-flex h-full w-full
                    animate-ping rounded-full
                    bg-[#E45B32] opacity-60
                  " />
                  <span className="
                    relative inline-flex h-2 w-2
                    rounded-full bg-[#E45B32]
                  " />
                </span>

                <span className="
                  text-[10px] font-medium
                  uppercase tracking-[0.14em]
                  text-[#D4BDA9]
                ">
                  Welcome to my world
                </span>
              </div>
            </motion.div>

            {/* HERO INTRO */}
            <div className="mb-9 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="
                  mb-5 inline-flex items-center gap-2
                  border border-[#B85A27]/40
                  bg-[#B85A27]/10
                  px-4 py-2
                  text-[10px] font-semibold
                  uppercase tracking-[0.22em]
                  text-[#E5A34B]
                "
              >
                <Sparkles size={13} />
                An Interactive Portfolio
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="
                  mb-3 text-[10px] sm:text-xs font-medium
                  uppercase tracking-[0.35em]
                  text-[#A18F79]
                "
              >
                Beyond the ordinary
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="
                  text-4xl sm:text-5xl md:text-6xl
                  font-black leading-[1]
                  tracking-[-0.055em]
                  text-[#E5D9C7]
                "
              >
                ENTER
                <span className="
                  text-transparent
                  bg-clip-text
                  bg-gradient-to-r
                  from-[#E45B32]
                  via-[#C21817]
                  to-[#E5A34B]
                ">
                  {" "}MY WORLD.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="
                  mx-auto mt-5 max-w-lg
                  text-sm leading-7
                  text-[#A18F79]
                "
              >
                A little bit of engineering, a little bit of creativity,
                and a whole lot of curiosity. How would you like to explore?
              </motion.p>
            </div>

            {/* VISITOR CARDS */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {visitorOptions.map((option, index) => {
                const Icon = option.icon;

                return (
                  <motion.button
                    key={option.id}
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleEntry(option.id)}
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.5 + index * 0.15,
                      duration: 0.7,
                    }}
                    whileHover={{
                      y: -7,
                      transition: { duration: 0.25 },
                    }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      "--card-accent": option.color,
                      "--card-glow": option.glow,
                      "--card-border": option.border,
                    }}
                    className="
                      group relative min-h-[290px]
                      overflow-hidden
                      border border-[#503126]
                      bg-[#1C100C]/85
                      p-6 sm:p-7
                      text-left
                      transition-all duration-500
                      hover:border-[var(--card-border)]
                      hover:shadow-[0_25px_80px_var(--card-glow)]
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                    "
                  >
                    {/* Card gradient */}
                    <div className={`
                      absolute inset-0
                      bg-gradient-to-br ${option.gradient}
                      opacity-40
                      transition-opacity duration-500
                      group-hover:opacity-100
                    `} />

                    {/* Decorative circle */}
                    <div className="
                      absolute -right-20 -top-24
                      h-56 w-56 rounded-full
                      border border-white/[0.05]
                      transition-transform duration-700
                      group-hover:scale-125
                    " />

                    <div
                      className="
                        absolute -right-10 -top-14
                        h-44 w-44 rounded-full
                        blur-[75px]
                        opacity-0
                        transition-opacity duration-500
                        group-hover:opacity-100
                      "
                      style={{ backgroundColor: option.glow }}
                    />

                    <div className="relative z-10 flex h-full flex-col">
                      {/* Card top */}
                      <div className="flex items-center justify-between">
                        <span
                          className="
                            border px-3 py-1.5
                            text-[9px] font-bold
                            uppercase tracking-[0.2em]
                          "
                          style={{
                            color: option.color,
                            borderColor: option.border,
                            backgroundColor: option.glow,
                          }}
                        >
                          {option.label}
                        </span>

                        <span className="
                          text-[10px] font-semibold
                          tracking-[0.2em]
                          text-[#70594A]
                        ">
                          {option.number} / 02
                        </span>
                      </div>

                      {/* Icon */}
                      <div className="my-6 flex items-center justify-between">
                        <motion.div
                          whileHover={{ rotate: -8, scale: 1.08 }}
                          transition={{ duration: 0.3 }}
                          className="
                            flex h-14 w-14
                            items-center justify-center
                            border
                            bg-[#110907]/70
                            transition-all duration-500
                            group-hover:scale-105
                          "
                          style={{
                            color: option.color,
                            borderColor: option.border,
                            boxShadow: `0 0 35px ${option.glow}`,
                          }}
                        >
                          <Icon size={27} strokeWidth={1.5} />
                        </motion.div>

                        <motion.div
                          animate={{ rotate: [0, 5, -5, 0] }}
                          transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="text-[#503126]"
                        >
                          <BrainCircuit size={27} strokeWidth={1} />
                        </motion.div>
                      </div>

                      {/* Card text */}
                      <div>
                        <h2 className="
                          text-xl sm:text-2xl
                          font-bold tracking-tight
                          text-[#E5D9C7]
                          transition-colors duration-300
                          group-hover:text-white
                        ">
                          {option.title}
                        </h2>

                        <p className="
                          mt-3 max-w-md
                          text-sm leading-6
                          text-[#A18F79]
                        ">
                          {option.description}
                        </p>
                      </div>

                      {/* Bottom */}
                      <div className="
                        mt-auto pt-6
                        flex items-center justify-between
                        border-t border-[#503126]/80
                      ">
                        <div>
                          <p
                            className="
                              text-[9px] font-semibold
                              uppercase tracking-[0.16em]
                            "
                            style={{ color: option.color }}
                          >
                            YOUR JOURNEY STARTS HERE
                          </p>

                          <p className="
                            mt-1 text-[10px]
                            tracking-wide text-[#A18F79]
                          ">
                            {option.detail}
                          </p>
                        </div>

                        <div
                          className="
                            flex h-10 w-10 items-center justify-center
                            border border-[#503126]
                            bg-[#110907]
                            transition-all duration-300
                            group-hover:scale-110
                          "
                          style={{ color: option.color }}
                        >
                          <ArrowUpRight size={19} />
                        </div>
                      </div>
                    </div>

                    {/* Bottom animated accent */}
                    <div
                      className="
                        absolute bottom-0 left-0
                        h-[3px] w-0
                        transition-all duration-700
                        group-hover:w-full
                      "
                      style={{ backgroundColor: option.color }}
                    />
                  </motion.button>
                );
              })}
            </div>

            {/* FOOTER */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="
                mt-8 flex flex-col
                items-center justify-between
                gap-3 border-t border-[#503126]/70
                pt-5 sm:flex-row
              "
            >
              <div className="flex items-center gap-3">
                <span className="
                  text-[9px] uppercase
                  tracking-[0.18em] text-[#70594A]
                ">
                  Crafted with curiosity & code
                </span>

                <span className="h-1 w-1 rounded-full bg-[#A20C0E]" />

                <span className="
                  text-[9px] uppercase
                  tracking-[0.18em] text-[#70594A]
                ">
                  2026 — ∞
                </span>
              </div>

              <div className="
                flex items-center gap-2
                text-[9px] uppercase
                tracking-[0.14em] text-[#A18F79]
              ">
                <Volume2 size={13} className="text-[#E5A34B]" />
                Soundtrack available for students
              </div>
            </motion.div>
          </main>
        </motion.div>
      ) : (
        /* CINEMATIC LOADING SCREEN */
        <motion.div
          key="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            overflow-hidden bg-[#110907]
            font-poppins
          "
        >
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{
              duration: 1.1,
              ease: [0.83, 0, 0.17, 1],
            }}
            style={{ transformOrigin: "bottom" }}
            className="
              absolute inset-0
              bg-gradient-to-br
              from-[#110907]
              via-[#2A100D]
              to-[#6F080A]
            "
          />

          <div className="relative z-10 text-center">
            {/* LOADING ICON */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                delay: 0.15,
                duration: 0.5,
                ease: "easeOut",
              }}
              className="
                mx-auto mb-6 flex h-14 w-14
                items-center justify-center
                border border-[#C21817]/50
                bg-[#A20C0E]/15
                text-[#E5A34B]
              "
            >
              {selectedType === "student" ? (
                <GraduationCap size={26} />
              ) : (
                <BriefcaseBusiness size={26} />
              )}
            </motion.div>

            {/* MAIN LOADING TEXT */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.25,
                duration: 0.6,
                ease: "easeOut",
              }}
              className="
                text-2xl sm:text-3xl
                font-bold tracking-tight
                text-[#E5D9C7]
              "
            >
              Brace yourself
              <span className="text-[#E45B32]">.</span>
            </motion.p>

            {/* SUBTITLE */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 0.65,
                duration: 0.5,
              }}
              className="
                mt-3 text-[9px]
                uppercase tracking-[0.3em]
                text-[#C17A61]
              "
            >
              Hee-hee! Loading...
            </motion.p>

            {/* PROGRESS BAR */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 100 }}
              transition={{
                delay: 0.7,
                duration: 1.5,
                ease: "easeInOut",
              }}
              className="
                mx-auto mt-7 h-[2px]
                bg-gradient-to-r
                from-[#A20C0E]
                via-[#E45B32]
                to-[#E5A34B]
              "
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EntryScreen;