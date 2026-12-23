import React from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX, Sparkles } from "lucide-react";
import { useAudio } from "../contexts/AudioContext";

const AudioToggle = () => {
  const { isPlaying, toggleAudio, hasEntered } = useAudio();

  if (!hasEntered) return null;

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.7,
        y: 20,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className="
        fixed
        bottom-6
        right-6
        z-40
        sm:bottom-8
        sm:right-8
      "
    >
      <motion.button
        type="button"
        onClick={toggleAudio}
        whileHover={{
          scale: 1.07,
          y: -3,
        }}
        whileTap={{
          scale: 0.94,
        }}
        aria-label={isPlaying ? "Mute background audio" : "Play background audio"}
        aria-pressed={isPlaying}
        title={isPlaying ? "Mute audio" : "Enable audio"}
        className="
          group
          relative
          flex
          h-14
          w-14
          items-center
          justify-center
          overflow-hidden
          border
          border-[#503126]
          bg-[#1C100C]
          shadow-[0_8px_30px_rgba(0,0,0,0.4)]
          transition-all
          duration-300
          hover:border-[#A20C0E]
          hover:shadow-[0_0_25px_rgba(162,12,14,0.2)]
          sm:h-16
          sm:w-16
        "
      >
        {/* Hover Background */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-br
            from-[#A20C0E]/15
            to-transparent
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
          "
        />

        {/* Active Audio Indicator */}
        {isPlaying && (
          <motion.div
            initial={{
              scale: 0.8,
              opacity: 0,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.4, 0, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              inset-0
              border
              border-[#A20C0E]/60
            "
          />
        )}

        {/* Ambient Accent */}
        <motion.div
          animate={
            isPlaying
              ? { opacity: [0.1, 0.3, 0.1] }
              : { opacity: 0.08 }
          }
          transition={{
            duration: 2.5,
            repeat: isPlaying ? Infinity : 0,
            ease: "easeInOut",
          }}
          className="
            absolute
            -right-5
            -top-5
            h-14
            w-14
            rounded-full
            bg-[#A20C0E]
            blur-2xl
          "
        />

        {/* Audio Icon */}
        <motion.div
          key={isPlaying ? "playing" : "muted"}
          initial={{
            opacity: 0,
            scale: 0.75,
            rotate: -15,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
          }}
          transition={{
            duration: 0.3,
          }}
          className="relative z-10"
        >
          {isPlaying ? (
            <Volume2
              size={24}
              strokeWidth={1.8}
              className="text-[#D21B17]"
            />
          ) : (
            <VolumeX
              size={24}
              strokeWidth={1.8}
              className="text-[#A18F79] transition-colors group-hover:text-[#E5D9C7]"
            />
          )}
        </motion.div>

        {/* Active Status Indicator */}
        {isPlaying && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            className="
              absolute
              right-2
              top-2
              z-10
            "
          >
            <Sparkles
              size={11}
              className="text-[#D21B17]"
            />
          </motion.div>
        )}
      </motion.button>
    </motion.div>
  );
};

export default AudioToggle;
