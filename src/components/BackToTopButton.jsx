import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility, {
      passive: true,
    });

    // Set initial state
    toggleVisibility();

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          initial={{
            opacity: 0,
            scale: 0.7,
            y: 15,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.7,
            y: 15,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          whileHover={{
            scale: 1.08,
            y: -3,
          }}
          whileTap={{
            scale: 0.94,
          }}
          className="
            group
            fixed
            bottom-6
            left-6
            z-40
            flex
            h-14
            w-14
            items-center
            justify-center
            overflow-hidden
            border
            border-[#503126]
            bg-[#1C100C]
            text-[#A18F79]
            shadow-[0_8px_30px_rgba(0,0,0,0.4)]
            transition-all
            duration-300
            hover:border-[#A20C0E]
            hover:bg-[#24110D]
            hover:text-[#E5D9C7]
            hover:shadow-[0_0_25px_rgba(162,12,14,0.2)]
            sm:bottom-8
            sm:left-8
          "
        >
          {/* Crimson Hover Glow */}
          <div className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-br
            from-[#A20C0E]/20
            to-transparent
            opacity-0
            transition-opacity
            duration-300
            group-hover:opacity-100
          " />

          {/* Animated Arrow */}
          <motion.div
            animate={{
              y: [0, -4, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10"
          >
            <ChevronUp
              size={25}
              strokeWidth={1.8}
              className="
                transition-colors
                duration-300
                group-hover:text-[#D21B17]
              "
            />
          </motion.div>

          {/* Bottom Accent */}
          <div className="
            absolute
            bottom-0
            left-0
            h-[2px]
            w-0
            bg-[#A20C0E]
            transition-all
            duration-300
            group-hover:w-full
          " />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTopButton;
