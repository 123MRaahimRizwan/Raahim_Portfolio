import React from "react";
import { motion } from "framer-motion";
import { FaHeart, FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { IoArrowUp, IoSparkles } from "react-icons/io5";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const socialLinks = [
    {
      icon: <FaGithub size={18} />,
      href: "https://github.com/123MRaahimRizwan",
      label: "GitHub",
    },
    {
      icon: <FaLinkedin size={18} />,
      href: "https://www.linkedin.com/in/muhammad-raahim-rizwan",
      label: "LinkedIn",
    },
    {
      icon: <FaYoutube size={18} />,
      href: "https://www.youtube.com/@programmingwithraahim",
      label: "YouTube",
    },
  ];

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#110907] px-6 pb-8 pt-20 md:px-12 md:pt-28">

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(#E5D9C7 1px, transparent 1px), linear-gradient(90deg, #E5D9C7 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        <div className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#A20C0E]/[0.07] blur-[140px]" />
        <div className="absolute -bottom-48 -left-40 h-[400px] w-[400px] rounded-full bg-[#A20C0E]/[0.05] blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* TOP DIVIDER */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-16 h-px w-full origin-left bg-gradient-to-r from-transparent via-[#A20C0E]/60 to-transparent md:mb-20"
        />

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:gap-16">

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-7"
          >
            <div className="inline-flex items-center gap-2 border border-[#503126] bg-[#1C100C] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9A88B]">
              <IoSparkles size={14} className="text-[#B41413]" />
              Portfolio & Personal Brand
            </div>

            <div>
              <h2 className="font-poppins text-3xl font-extrabold leading-tight tracking-tight text-[#E5D9C7] md:text-4xl">
                Muhammad
                <br />
                <span className="text-[#A20C0E]">
                  Raahim Rizwan
                </span>
              </h2>

              <div className="mt-5 h-1 w-16 bg-[#A20C0E]" />
            </div>

            <p className="max-w-md font-poppins text-sm leading-7 text-[#A18F79]">
              AI Engineering enthusiast focused on building intelligent
              systems, immersive digital experiences, and scalable modern
              applications with thoughtful design.
            </p>

            {/* BUILT WITH */}
            <div className="inline-flex items-center gap-2 border border-[#503126]/70 bg-[#1C100C] px-4 py-3 font-poppins text-xs text-[#A18F79]">
              Built with
              <FaHeart
                size={12}
                className="animate-pulse fill-[#A20C0E] text-[#A20C0E]"
              />
              by Muhammad Raahim Rizwan
            </div>
          </motion.div>

          {/* NAVIGATION */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-7"
          >
            <div>
              <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A20C0E]">
                Explore
              </p>

              <h3 className="mt-3 font-poppins text-xl font-bold text-[#E5D9C7]">
                Navigation
              </h3>
            </div>

            <div className="flex flex-col gap-5">
              {quickLinks.map((link, idx) => (
                <motion.a
                  key={idx}
                  href={link.href}
                  whileHover={{ x: 6 }}
                  className="group flex w-fit items-center gap-3 font-poppins text-sm text-[#A18F79] transition-colors duration-300 hover:text-[#E5D9C7]"
                >
                  <span className="text-[#A20C0E] opacity-0 transition-opacity group-hover:opacity-100">
                    →
                  </span>

                  <span>{link.label}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* SOCIAL LINKS */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-7"
          >
            <div>
              <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A20C0E]">
                Stay Connected
              </p>

              <h3 className="mt-3 font-poppins text-xl font-bold text-[#E5D9C7]">
                Find Me Online
              </h3>
            </div>

            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  whileHover={{ scale: 1.08, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-12 w-12 items-center justify-center border border-[#503126] bg-[#1C100C] text-[#A18F79] transition-all duration-300 hover:border-[#A20C0E] hover:bg-[#A20C0E]/10 hover:text-[#E5D9C7]"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            <p className="max-w-xs font-poppins text-sm leading-7 text-[#A18F79]">
              Open to collaborations, freelance projects, AI engineering
              opportunities, and creative tech discussions.
            </p>
          </motion.div>
        </div>

        {/* BOTTOM SECTION */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-[#503126]/70 pt-8 md:flex-row"
        >
          {/* COPYRIGHT */}
          <p className="text-center font-poppins text-[10px] leading-6 tracking-wide text-[#705B49] md:text-left">
            © {currentYear} Muhammad Raahim Rizwan.
            <span className="block md:inline">
              {" "}Crafted with precision and creativity.
            </span>
          </p>

          {/* BACK TO TOP */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="group flex items-center gap-3 border border-[#503126] bg-[#1C100C] px-5 py-3 font-poppins text-xs font-medium text-[#A18F79] transition-all duration-300 hover:border-[#A20C0E] hover:text-[#E5D9C7]"
          >
            <span>Back to Top</span>

            <IoArrowUp
              size={17}
              className="text-[#A20C0E] transition-transform duration-300 group-hover:-translate-y-1"
            />
          </motion.button>
        </motion.div>

        {/* FINAL ACCENT */}
        <div className="mt-10 flex justify-center">
          <div className="h-1 w-12 bg-[#A20C0E]" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
