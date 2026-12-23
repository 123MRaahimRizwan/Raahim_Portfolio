import React, { useEffect, useState } from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  GoHomeFill,
  GoProjectSymlink,
} from "react-icons/go";

import {
  FaGithub,
  FaLinkedin,
  FaYoutube,
  FaBlog,
} from "react-icons/fa";

import {
  UserRound,
} from "lucide-react";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(window.scrollY > 20);

      const sections = ["home", "about", "projects"];

      sections.forEach((section) => {
        const el = document.getElementById(section);

        if (el) {
          const top = el.offsetTop - 180;
          const bottom = top + el.offsetHeight;

          if (
            window.scrollY >= top &&
            window.scrollY < bottom
          ) {
            setActiveSection(section);
          }
        }
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    {
      icon: <GoHomeFill size={17} />,
      label: "Home",
      link: "#home",
      section: "home",
    },
    {
      icon: <UserRound size={17} />,
      label: "About",
      link: "#about",
      section: "about",
    },
    {
      icon: <GoProjectSymlink size={18} />,
      label: "Projects",
      link: "#projects",
      section: "projects",
    },
    {
      icon: <FaGithub size={17} />,
      label: "GitHub",
      link: "https://github.com/123MRaahimRizwan",
      external: true,
    },
    {
      icon: <FaLinkedin size={17} />,
      label: "LinkedIn",
      link: "https://www.linkedin.com/in/muhammad-raahim-rizwan",
      external: true,
    },
    {
      icon: <FaYoutube size={17} />,
      label: "YouTube",
      link: "https://www.youtube.com/@programmingwithraahim",
      external: true,
    },
    {
      icon: <FaBlog size={16} />,
      label: "Blogs",
      link: "https://medium.com/@rizwan4601146",
      external: true,
    },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="
        fixed top-5 left-1/2 -translate-x-1/2
        z-50 w-full px-3
        flex justify-center
        font-poppins
      "
    >
      <motion.div
        animate={{
          backgroundColor: isScrolling
            ? "rgba(17,9,7,0.96)"
            : "rgba(28,16,12,0.85)",

          borderColor: isScrolling
            ? "rgba(128,53,43,0.55)"
            : "rgba(80,49,38,0.55)",

          boxShadow: isScrolling
            ? "0 12px 45px rgba(0,0,0,0.55)"
            : "0 8px 30px rgba(0,0,0,0.25)",
        }}
        transition={{ duration: 0.3 }}
        className="
          relative overflow-visible
          flex items-center justify-center
          gap-0.5 sm:gap-1
          px-2 py-2
          rounded-full
          border
          backdrop-blur-2xl
        "
      >
        {/* Subtle atmospheric glow */}
        <div className="
          absolute inset-0 rounded-full
          bg-gradient-to-r
          from-[#A20C0E]/[0.06]
          via-transparent
          to-[#A20C0E]/[0.06]
          pointer-events-none
        " />

        {navItems.map((item, index) => {
          const isActive =
            activeSection === item.section &&
            !item.external;

          return (
            <motion.a
              key={index}
              href={item.link}
              target={item.external ? "_blank" : "_self"}
              rel={
                item.external
                  ? "noopener noreferrer"
                  : undefined
              }
              aria-label={item.label}
              aria-current={
                isActive ? "page" : undefined
              }
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative group"
            >
              {/* Active background */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 28,
                    }}
                    className="
                      absolute inset-0 rounded-full
                      bg-[#A20C0E]
                      shadow-[0_0_20px_rgba(162,12,14,0.25)]
                    "
                  />
                )}
              </AnimatePresence>

              {/* Navigation item */}
              <div
                className={`
                  relative z-10
                  flex items-center justify-center
                  gap-2
                  px-3 sm:px-4
                  py-3
                  rounded-full
                  transition-all duration-300
                  ${
                    isActive
                      ? "text-[#FFF0E4]"
                      : "text-[#A18F79] hover:text-[#E5D9C7] hover:bg-[#503126]/40"
                  }
                `}
              >
                <span className="shrink-0">
                  {item.icon}
                </span>

                <span className="
                  hidden sm:block
                  text-xs font-medium
                  tracking-wide
                ">
                  {item.label}
                </span>
              </div>

              {/* Tooltip for smaller screens */}
              <div className="
                absolute bottom-full left-1/2
                -translate-x-1/2 mb-3
                px-3 py-1.5
                rounded-lg
                border border-[#503126]
                bg-[#1C100C]
                text-[#E5D9C7]
                text-xs font-medium
                whitespace-nowrap
                opacity-0
                group-hover:opacity-100
                transition-opacity duration-200
                pointer-events-none
                sm:hidden
              ">
                {item.label}
              </div>
            </motion.a>
          );
        })}
      </motion.div>
    </motion.nav>
  );
};

export default Navbar;
