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
  Play,
  X,
  Film,
} from "lucide-react";

const EntryScreen = ({ onEnter }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedType, setSelectedType] = useState(null);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const { startMusic } = useAudio();

  // Replace with your actual YouTube video ID.
  // const trailerUrl = "https://www.youtube.com/embed/ICA0FzFn1eE?si=U8KuOAfTKg8WGlV8";
  const trailerUrl = "https://www.youtube.com/embed/qKGCxBLO3FU?si=R5DWX9WGOhQbd4ap";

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
            relative isolate min-h-screen w-full
            overflow-x-hidden bg-[#110907]
            px-4 py-6 sm:px-6 sm:py-8
            font-poppins
          "
        >
          {/* BACKGROUND */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <motion.div
              animate={{
                x: [0, 35, -15, 0],
                y: [0, -20, 15, 0],
                scale: [1, 1.1, 0.95, 1],
              }}
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute -right-32 -top-40
                h-[450px] w-[450px]
                rounded-full bg-[#B41413]/20
                blur-[120px]
              "
            />

            <motion.div
              animate={{
                x: [0, -25, 20, 0],
                y: [0, 25, -15, 0],
                scale: [1, 0.9, 1.1, 1],
              }}
              transition={{
                duration: 19,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute -bottom-40 -left-36
                h-[450px] w-[450px]
                rounded-full bg-[#B85A27]/15
                blur-[130px]
              "
            />

            <div className="
              absolute left-[40%] top-[35%]
              h-[250px] w-[250px]
              rounded-full bg-[#E5A34B]/[0.06]
              blur-[100px]
            " />

            <div className="
              absolute inset-0 opacity-[0.035]
              bg-[linear-gradient(rgba(229,217,199,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(229,217,199,0.5)_1px,transparent_1px)]
              bg-[size:65px_65px]
            " />

            <div className="
              absolute inset-0
              bg-[radial-gradient(ellipse_at_center,transparent_15%,#110907_100%)]
            " />

            <div className="
              absolute left-0 top-0 h-px w-full
              bg-gradient-to-r from-transparent via-[#C21817]/70 to-transparent
            " />

            <div className="
              absolute bottom-0 left-0 h-px w-full
              bg-gradient-to-r from-transparent via-[#B85A27]/50 to-transparent
            " />
          </div>

          {/* PAGE CONTENT */}
          <main className="mx-auto w-full max-w-6xl">

            {/* HEADER */}
            <motion.header
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="
                mb-8 flex flex-col items-center justify-between
                gap-4 sm:flex-row
              "
            >
              <div className="flex items-center gap-2.5">
                <div className="
                  flex h-9 w-9 items-center justify-center
                  border border-[#A20C0E]/50
                  bg-[#A20C0E]/10 text-[#E45B32]
                ">
                  <Code2 size={18} />
                </div>

                <div>
                  <p className="
                    text-[11px] font-bold tracking-[0.17em]
                    text-[#E5D9C7]
                  ">
                    M.RAAHIM RIZWAN
                  </p>
                  <p className="
                    text-[9px] uppercase tracking-[0.16em]
                    text-[#A18F79]
                  ">
                    AI · Engineering · Innovation
                  </p>
                </div>
              </div>

              <div className="
                flex items-center gap-2
                border border-[#503126]
                bg-[#1C100C]/70 px-3 py-2
              ">
                <span className="
                  h-1.5 w-1.5 rounded-full
                  bg-[#E45B32] animate-pulse
                " />
                <span className="
                  text-[9px] font-medium uppercase
                  tracking-[0.13em] text-[#D4BDA9]
                ">
                  Welcome to my world
                </span>
              </div>
            </motion.header>

            {/* HERO */}
            <section className="mb-8 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="
                  mb-3 inline-flex items-center gap-1.5
                  border border-[#B85A27]/40
                  bg-[#B85A27]/10 px-3 py-1.5
                  text-[9px] font-semibold uppercase
                  tracking-[0.22em] text-[#E5A34B]
                "
              >
                <Sparkles size={12} />
                An Interactive Portfolio
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="
                  mb-2 text-[10px] font-medium
                  uppercase tracking-[0.35em]
                  text-[#A18F79]
                "
              >
                Beyond the ordinary
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="
                  text-3xl font-black leading-tight
                  tracking-[-0.06em] text-[#E5D9C7]
                  sm:text-4xl md:text-5xl lg:text-6xl
                "
              >
                ENTER
                <span className="
                  text-transparent bg-clip-text
                  bg-gradient-to-r
                  from-[#E45B32] via-[#C21817] to-[#E5A34B]
                ">
                  {" "}MY WORLD.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="
                  mx-auto mt-3 max-w-xl
                  text-xs leading-6 text-[#A18F79]
                  sm:text-sm
                "
              >
                A little bit of engineering, a little bit of creativity,
                and a whole lot of curiosity. How would you like to explore?
              </motion.p>
            </section>

            {/* RESPONSIVE MAIN GRID */}
            <div className="
              grid grid-cols-1 items-stretch gap-5
              lg:grid-cols-[0.9fr_1.1fr]
              lg:gap-6
            ">

              {/* TRAILER */}
              <motion.section
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.7 }}
                className="flex flex-col"
              >
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Film size={13} className="text-[#E45B32]" />
                    <span className="
                      text-[9px] font-semibold uppercase
                      tracking-[0.18em] text-[#D4BDA9]
                    ">
                      A glimpse into my world
                    </span>
                  </div>

                  <span className="
                    text-[8px] uppercase tracking-[0.13em]
                    text-[#70594A]
                  ">
                    Trailer · 01
                  </span>
                </div>

                <motion.button
                  type="button"
                  onClick={() => setIsTrailerOpen(true)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="
                    group relative flex-1 overflow-hidden
                    border border-[#604033] bg-[#1C100C]
                    text-left
                    shadow-[0_12px_40px_rgba(162,12,14,0.12)]
                  "
                  aria-label="Play portfolio trailer"
                >
                  <div className="
                    relative flex min-h-[190px] h-full
                    items-center overflow-hidden
                    bg-[radial-gradient(ellipse_at_70%_40%,#6F2018_0%,#28100D_45%,#110907_100%)]
                    sm:min-h-[220px] lg:min-h-[260px]
                  ">
                    <div className="
                      absolute inset-0 opacity-30
                      bg-[linear-gradient(135deg,transparent_35%,#E45B32_100%)]
                    " />

                    <div className="
                      absolute inset-0
                      bg-[linear-gradient(90deg,#110907_0%,transparent_90%)]
                    " />

                    <div className="
                      absolute -right-10 -top-16
                      h-56 w-56 rounded-full
                      border border-[#E5A34B]/20
                    " />

                    <div className="
                      absolute -right-3 -top-10
                      h-40 w-40 rounded-full
                      border border-[#E45B32]/20
                    " />

                    <div className="relative z-10 px-5 py-8 sm:px-7">
                      <p className="
                        mb-2 text-[9px] font-semibold
                        uppercase tracking-[0.25em]
                        text-[#E5A34B]
                      ">
                        The journey so far
                      </p>

                      <h2 className="
                        text-xl font-black tracking-tight
                        text-[#E5D9C7] sm:text-2xl
                      ">
                        BEYOND
                        <span className="text-[#E45B32]"> CODE.</span>
                      </h2>

                      <p className="
                        mt-2 text-[10px] tracking-wide
                        text-[#A18F79] sm:text-xs
                      ">
                        Ideas. Intelligence. Innovation.
                      </p>
                    </div>

                    <div className="
                      absolute right-5 top-1/2 z-10
                      -translate-y-1/2 sm:right-8
                    ">
                      <motion.div
                        whileHover={{ scale: 1.12 }}
                        className="
                          flex h-11 w-11 items-center justify-center
                          rounded-full border border-[#E5A34B]/60
                          bg-[#A20C0E]/80 text-[#F5E9DB]
                          shadow-[0_0_25px_rgba(228,91,50,0.35)]
                          transition-colors duration-300
                          group-hover:bg-[#C21817]
                          sm:h-14 sm:w-14
                        "
                      >
                        <Play size={19} fill="currentColor" className="ml-0.5" />
                      </motion.div>
                    </div>

                    <div className="
                      absolute bottom-0 left-0 h-[2px] w-full
                      bg-gradient-to-r
                      from-[#A20C0E] via-[#E45B32] to-[#E5A34B]
                    " />
                  </div>
                </motion.button>

                <p className="
                  mt-2 text-center text-[8px]
                  uppercase tracking-[0.13em]
                  text-[#70594A]
                ">
                  Press play to experience the trailer
                </p>
              </motion.section>

              {/* VISITOR OPTIONS */}
              <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {visitorOptions.map((option, index) => {
                  const Icon = option.icon;

                  return (
                    <motion.button
                      key={option.id}
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => handleEntry(option.id)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.4 + index * 0.12,
                        duration: 0.6,
                      }}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      style={{
                        "--card-accent": option.color,
                        "--card-glow": option.glow,
                        "--card-border": option.border,
                      }}
                      className="
                        group relative flex min-h-[180px]
                        flex-col overflow-hidden
                        border border-[#503126]
                        bg-[#1C100C]/85 p-4
                        text-left transition-all duration-500
                        hover:border-[var(--card-border)]
                        hover:shadow-[0_15px_45px_var(--card-glow)]
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                        sm:min-h-[190px] sm:p-5
                      "
                    >
                      <div className={`
                        absolute inset-0
                        bg-gradient-to-br ${option.gradient}
                        opacity-40 transition-opacity duration-500
                        group-hover:opacity-100
                      `} />

                      <div className="
                        absolute -right-16 -top-20
                        h-48 w-48 rounded-full
                        border border-white/[0.05]
                        transition-transform duration-700
                        group-hover:scale-125
                      " />

                      <div
                        className="
                          absolute -right-8 -top-10
                          h-36 w-36 rounded-full
                          blur-[65px] opacity-0
                          transition-opacity duration-500
                          group-hover:opacity-100
                        "
                        style={{ backgroundColor: option.glow }}
                      />

                      <div className="relative z-10 flex h-full flex-1 flex-col">
                        <div className="flex items-center justify-between">
                          <span
                            className="
                              border px-2 py-1
                              text-[8px] font-bold
                              uppercase tracking-[0.18em]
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
                            text-[9px] font-semibold
                            tracking-[0.15em] text-[#70594A]
                          ">
                            {option.number} / 02
                          </span>
                        </div>

                        <div className="
                          my-3 flex items-center justify-between
                        ">
                          <div
                            className="
                              flex h-10 w-10 items-center justify-center
                              border bg-[#110907]/70
                            "
                            style={{
                              color: option.color,
                              borderColor: option.border,
                              boxShadow: `0 0 25px ${option.glow}`,
                            }}
                          >
                            <Icon size={21} strokeWidth={1.5} />
                          </div>

                          <BrainCircuit
                            size={23}
                            strokeWidth={1}
                            className="text-[#503126]"
                          />
                        </div>

                        <div>
                          <h2 className="
                            text-base font-bold tracking-tight
                            text-[#E5D9C7] sm:text-lg
                            transition-colors duration-300
                            group-hover:text-white
                          ">
                            {option.title}
                          </h2>

                          <p className="
                            mt-1.5 text-[10px] leading-[1.6]
                            text-[#A18F79] sm:text-[11px]
                          ">
                            {option.description}
                          </p>
                        </div>

                        <div className="
                          mt-auto flex items-center justify-between
                          border-t border-[#503126]/80 pt-3
                        ">
                          <div>
                            <p
                              className="
                                text-[8px] font-semibold
                                uppercase tracking-[0.15em]
                              "
                              style={{ color: option.color }}
                            >
                              YOUR JOURNEY STARTS HERE
                            </p>

                            <p className="
                              mt-0.5 text-[9px]
                              tracking-wide text-[#A18F79]
                            ">
                              {option.detail}
                            </p>
                          </div>

                          <div
                            className="
                              flex h-8 w-8 items-center justify-center
                              border border-[#503126]
                              bg-[#110907] transition-transform
                              duration-300 group-hover:scale-110
                            "
                            style={{ color: option.color }}
                          >
                            <ArrowUpRight size={17} />
                          </div>
                        </div>
                      </div>

                      <div
                        className="
                          absolute bottom-0 left-0
                          h-[2px] w-0
                          transition-all duration-700
                          group-hover:w-full
                        "
                        style={{ backgroundColor: option.color }}
                      />
                    </motion.button>
                  );
                })}
              </section>
            </div>

            {/* FOOTER */}
            <motion.footer
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="
                mt-8 flex flex-col items-center
                justify-between gap-3
                border-t border-[#503126]/70
                pt-4 sm:flex-row
              "
            >
              <div className="flex items-center gap-2.5">
                <span className="
                  text-[8px] uppercase tracking-[0.17em]
                  text-[#70594A]
                ">
                  Crafted with curiosity & code
                </span>

                <span className="h-1 w-1 rounded-full bg-[#A20C0E]" />

                <span className="
                  text-[8px] uppercase tracking-[0.17em]
                  text-[#70594A]
                ">
                  2026 — ∞
                </span>
              </div>

              <div className="
                flex items-center gap-1.5
                text-[8px] uppercase tracking-[0.13em]
                text-[#A18F79]
              ">
                <Volume2 size={12} className="text-[#E5A34B]" />
                Soundtrack available for students
              </div>
            </motion.footer>
          </main>

          {/* TRAILER MODAL */}
          <AnimatePresence>
            {isTrailerOpen && (
              <motion.div
                key="trailer-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsTrailerOpen(false)}
                className="
                  fixed inset-0 z-[200]
                  flex items-center justify-center
                  bg-black/90 p-3 sm:p-6
                  backdrop-blur-md
                "
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  onClick={(e) => e.stopPropagation()}
                  className="
                    relative w-full max-w-4xl
                    overflow-hidden border border-[#604033]
                    bg-[#110907]
                    shadow-[0_0_70px_rgba(162,12,14,0.2)]
                  "
                >
                  <div className="
                    flex items-center justify-between
                    border-b border-[#503126]
                    px-3 py-2
                  ">
                    <div className="flex items-center gap-2">
                      <Film size={14} className="text-[#E45B32]" />
                      <span className="
                        text-[10px] font-semibold uppercase
                        tracking-[0.16em] text-[#E5D9C7]
                      ">
                        The Portfolio Trailer
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsTrailerOpen(false)}
                      className="
                        flex h-7 w-7 items-center justify-center
                        border border-[#503126]
                        text-[#A18F79] transition-colors
                        hover:border-[#E45B32] hover:text-[#E45B32]
                      "
                      aria-label="Close trailer"
                    >
                      <X size={15} />
                    </button>
                  </div>

                  <div className="aspect-video w-full bg-black">
                    <iframe
                      src={trailerUrl}
                      title="Raahim Rizwan Portfolio Trailer"
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>

                  <div className="
                    flex items-center justify-between
                    gap-3 px-3 py-2
                  ">
                    <p className="text-[9px] text-[#A18F79]">
                      Ideas · Intelligence · Innovation
                    </p>
                    <span className="
                      text-[8px] uppercase tracking-[0.15em]
                      text-[#E5A34B]
                    ">
                      RAAHIM RIZWAN
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ) : (
        /* CINEMATIC LOADING SCREEN */
        <motion.div
          key="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="
            fixed inset-0 z-[100]
            flex min-h-screen items-center justify-center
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
              from-[#110907] via-[#2A100D] to-[#6F080A]
            "
          />

          <div className="relative z-10 px-4 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                delay: 0.15,
                duration: 0.5,
                ease: "easeOut",
              }}
              className="
                mx-auto mb-5 flex h-12 w-12
                items-center justify-center
                border border-[#C21817]/50
                bg-[#A20C0E]/15 text-[#E5A34B]
              "
            >
              {selectedType === "student" ? (
                <GraduationCap size={23} />
              ) : (
                <BriefcaseBusiness size={23} />
              )}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.25,
                duration: 0.6,
                ease: "easeOut",
              }}
              className="
                text-2xl font-black tracking-tight
                text-[#E5D9C7] sm:text-3xl
              "
            >
              Brace yourself
              <span className="text-[#E45B32]">.</span>
            </motion.p>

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

            <div className="
              mx-auto mt-6 h-[2px] w-40
              overflow-hidden bg-[#503126]
            ">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: 0.7,
                  duration: 1.5,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "left" }}
                className="
                  h-full w-full
                  bg-gradient-to-r
                  from-[#A20C0E] via-[#E45B32] to-[#E5A34B]
                "
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EntryScreen;