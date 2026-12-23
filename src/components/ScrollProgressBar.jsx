import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ScrollProgressBar = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress =
        totalHeight > 0
          ? (window.scrollY / totalHeight) * 100
          : 0;

      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: scrollProgress / 100 }}
      transition={{ type: "tween", duration: 0.12, ease: "easeOut" }}
      className="
        fixed
        top-0
        left-0
        z-[9999]
        h-[3px]
        w-full
        origin-left
        bg-gradient-to-r
        from-[#6F080A]
        via-[#A20C0E]
        to-[#D21B17]
        shadow-[0_0_12px_rgba(162,12,14,0.65)]
        pointer-events-none
      "
      style={{ width: "100%" }}
    />
  );
};

export default ScrollProgressBar;
