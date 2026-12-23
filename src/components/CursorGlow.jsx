import React, { useEffect, useRef } from "react";

const CursorGlow = () => {
  const glowRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    // Skip cursor glow on touch-based devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMouseMove = (e) => {
      if (!glowRef.current) return;

      const { clientX, clientY } = e;

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      animationRef.current = requestAnimationFrame(() => {
        if (!glowRef.current) return;

        glowRef.current.style.transform = `
          translate3d(${clientX}px, ${clientY}px, 0)
          translate(-50%, -50%)
        `;
      });
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="
        pointer-events-none
        fixed
        left-0
        top-0
        z-30
        hidden
        h-32
        w-32
        rounded-full
        bg-[#A20C0E]/15
        opacity-70
        blur-[55px]
        will-change-transform
        md:block
      "
    />
  );
};

export default CursorGlow;
