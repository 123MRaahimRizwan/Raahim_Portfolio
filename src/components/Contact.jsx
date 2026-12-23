import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { IoSend, IoMail, IoSparkles } from "react-icons/io5";
import { FaMapPin } from "react-icons/fa6";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const formRef = useRef();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitStatus(null);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAIL_JS_SERVICE_ID,
        import.meta.env.VITE_EMAIL_JS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAIL_JS_PUBLIC_KEY
      )
      .then(
        () => {
          setSubmitStatus("success");
          formRef.current.reset();

          setFormData({
            name: "",
            email: "",
            message: "",
          });

          setIsSubmitting(false);

          setTimeout(() => {
            setSubmitStatus(null);
          }, 5000);
        },
        (error) => {
          console.error(error);
          setSubmitStatus("error");
          setIsSubmitting(false);
        }
      );
  };

  const contactInfo = [
    {
      icon: <IoMail size={21} />,
      label: "Email",
      value: "raahimrizwantcs@gmail.com",
      href: "mailto:raahimrizwantcs@gmail.com",
    },
    {
      icon: <FaMapPin size={19} />,
      label: "Location",
      value: "Karachi, Pakistan",
    },
  ];

  const socialLinks = [
    {
      icon: <FaGithub size={19} />,
      href: "https://github.com/123MRaahimRizwan",
      label: "GitHub",
    },
    {
      icon: <FaLinkedin size={19} />,
      href: "https://www.linkedin.com/in/muhammad-raahim-rizwan",
      label: "LinkedIn",
    },
    {
      icon: <FaYoutube size={19} />,
      href: "https://www.youtube.com/@programmingwithraahim",
      label: "YouTube",
    },
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen overflow-hidden bg-[#110907] px-6 py-28 md:px-12 md:py-36"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(#E5D9C7 1px, transparent 1px), linear-gradient(90deg, #E5D9C7 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        <motion.div
          animate={{
            x: [0, 35, -15, 0],
            y: [0, -20, 15, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-[#A20C0E]/[0.09] blur-[140px]"
        />

        <motion.div
          animate={{
            x: [0, -30, 20, 0],
            y: [0, 20, -15, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#A20C0E]/[0.07] blur-[130px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center md:mb-24"
        >
          <div className="mb-8 inline-flex items-center gap-2 border border-[#503126] bg-[#1C100C] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A88B]">
            <IoSparkles size={15} className="text-[#B41413]" />
            Get In Touch
          </div>

          <h1 className="font-poppins text-5xl font-extrabold leading-[1.08] tracking-tight text-[#E5D9C7] md:text-7xl">
            Let's Build
            <br />
            Something{" "}
            <span className="text-[#A20C0E]">
              Extraordinary.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl font-poppins text-sm leading-7 text-[#A18F79] md:text-base">
            Have a project idea, collaboration opportunity, or simply
            want to connect? I'm always open to meaningful conversations
            and ambitious ideas.
          </p>

          <div className="mt-9 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-[#503126]" />
            <div className="h-1.5 w-1.5 rotate-45 bg-[#A20C0E]" />
            <div className="h-px w-12 bg-[#503126]" />
          </div>
        </motion.div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-9">

          {/* LEFT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden border border-[#503126]/70 bg-[#1C100C] p-7 md:p-10"
          >
            {/* Decorative accent */}
            <div className="absolute right-0 top-0 h-28 w-28 bg-[#A20C0E]/[0.07] blur-3xl" />
            <div className="absolute left-0 top-0 h-1 w-20 bg-[#A20C0E]" />

            <div className="relative z-10">
              <span className="font-poppins text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A20C0E]">
                01 / Let's Connect
              </span>

              <h2 className="mt-5 font-poppins text-2xl font-bold text-[#E5D9C7] md:text-3xl">
                Contact Information
              </h2>

              <p className="mt-4 max-w-md font-poppins text-sm leading-7 text-[#A18F79]">
                I enjoy collaborating on AI products, modern web
                applications, and creative digital experiences that
                push boundaries.
              </p>

              {/* CONTACT DETAILS */}
              <div className="mt-10 space-y-4">
                {contactInfo.map((item, idx) => {
                  const Content = (
                    <>
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#503126] bg-[#110907] text-[#B41413] transition-all duration-300 group-hover:border-[#A20C0E]/60 group-hover:bg-[#A20C0E]/10">
                        {item.icon}
                      </div>

                      <div className="min-w-0">
                        <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.2em] text-[#705B49]">
                          {item.label}
                        </p>

                        <p className="mt-1 break-all font-poppins text-sm font-medium text-[#E5D9C7] transition-colors group-hover:text-[#D7B99D]">
                          {item.value}
                        </p>
                      </div>
                    </>
                  );

                  const className =
                    "group flex items-center gap-5 border border-[#503126]/60 bg-[#110907]/70 p-4 transition-all duration-300 hover:border-[#A20C0E]/50 hover:bg-[#24130E]";

                  return item.href ? (
                    <motion.a
                      key={idx}
                      href={item.href}
                      whileHover={{ x: 5 }}
                      className={className}
                    >
                      {Content}
                    </motion.a>
                  ) : (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 5 }}
                      className={className}
                    >
                      {Content}
                    </motion.div>
                  );
                })}
              </div>

              {/* DIVIDER */}
              <div className="my-10 h-px bg-[#503126]/70" />

              {/* SOCIAL LINKS */}
              <div>
                <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.25em] text-[#705B49]">
                  Find Me Elsewhere
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  {socialLinks.map((social, idx) => (
                    <motion.a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ y: -5, scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-12 w-12 items-center justify-center border border-[#503126] bg-[#110907] text-[#A18F79] transition-all duration-300 hover:border-[#A20C0E] hover:bg-[#A20C0E]/10 hover:text-[#E5D9C7]"
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* BOTTOM NOTE */}
              <div className="mt-12 border-l-2 border-[#A20C0E] pl-4">
                <p className="font-poppins text-xs leading-6 text-[#A18F79]">
                  Great things begin with a conversation.
                  <span className="block text-[#E5D9C7]">
                    Let's make something meaningful.
                  </span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT PANEL - FORM */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden border border-[#503126]/70 bg-[#1C100C] p-7 md:p-10"
          >
            <div className="absolute right-0 top-0 h-1 w-24 bg-[#A20C0E]" />

            <div className="relative z-10">
              <span className="font-poppins text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A20C0E]">
                02 / Your Message
              </span>

              <h2 className="mt-5 font-poppins text-2xl font-bold text-[#E5D9C7] md:text-3xl">
                Send Me a Message
              </h2>

              <p className="mt-3 font-poppins text-sm leading-7 text-[#A18F79]">
                Tell me what you're working on. I'd love to hear about it.
              </p>

              <div className="mt-9 space-y-7">

                {/* NAME */}
                <div className="space-y-3">
                  <label
                    htmlFor="contact-name"
                    className="font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9A88B]"
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full border border-[#503126]/70 bg-[#110907] px-5 py-4 font-poppins text-sm text-[#E5D9C7] placeholder:text-[#705B49] outline-none transition-all duration-300 focus:border-[#A20C0E] focus:shadow-[0_0_20px_rgba(162,12,14,0.10)]"
                  />
                </div>

                {/* EMAIL */}
                <div className="space-y-3">
                  <label
                    htmlFor="contact-email"
                    className="font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9A88B]"
                  >
                    Your Email
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full border border-[#503126]/70 bg-[#110907] px-5 py-4 font-poppins text-sm text-[#E5D9C7] placeholder:text-[#705B49] outline-none transition-all duration-300 focus:border-[#A20C0E] focus:shadow-[0_0_20px_rgba(162,12,14,0.10)]"
                  />
                </div>

                {/* MESSAGE */}
                <div className="space-y-3">
                  <label
                    htmlFor="contact-message"
                    className="font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9A88B]"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="contact-message"
                    rows={6}
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or idea..."
                    className="w-full resize-none border border-[#503126]/70 bg-[#110907] px-5 py-4 font-poppins text-sm leading-7 text-[#E5D9C7] placeholder:text-[#705B49] outline-none transition-all duration-300 focus:border-[#A20C0E] focus:shadow-[0_0_20px_rgba(162,12,14,0.10)]"
                  />
                </div>

                {/* STATUS */}
                <AnimatePresence mode="wait">
                  {submitStatus && (
                    <motion.div
                      key={submitStatus}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`border px-5 py-4 font-poppins text-sm ${
                        submitStatus === "success"
                          ? "border-emerald-500/30 bg-emerald-500/[0.07] text-emerald-300"
                          : "border-[#A20C0E]/50 bg-[#A20C0E]/[0.08] text-[#E5A19B]"
                      }`}
                    >
                      {submitStatus === "success"
                        ? "✓ Message sent successfully. I'll get back to you soon."
                        : "Something went wrong. Please try again or contact me directly by email."}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* SUBMIT BUTTON */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={!isSubmitting ? { y: -3 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden bg-[#A20C0E] px-6 py-5 font-poppins text-sm font-semibold tracking-wide text-[#FFF1E5] shadow-[0_8px_30px_rgba(162,12,14,0.18)] transition-all duration-300 hover:bg-[#C01818] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-[100%]" />

                  <span className="relative">
                    {isSubmitting ? "Sending Message..." : "Send Message"}
                  </span>

                  <motion.span
                    className="relative"
                    animate={
                      isSubmitting
                        ? { x: [0, 4, 0] }
                        : {}
                    }
                    transition={{
                      duration: 0.8,
                      repeat: isSubmitting ? Infinity : 0,
                    }}
                  >
                    <IoSend size={18} />
                  </motion.span>
                </motion.button>

                <p className="text-center font-poppins text-[10px] uppercase tracking-[0.15em] text-[#705B49]">
                  Your message will be sent directly to my inbox.
                </p>
              </div>
            </div>
          </motion.form>
        </div>

        {/* FOOTER */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[#503126]/70 pt-8 text-center sm:flex-row sm:text-left"
        >
          <p className="font-poppins text-[10px] uppercase tracking-[0.2em] text-[#705B49]">
            © {new Date().getFullYear()} · All Rights Reserved
          </p>

          <p className="font-poppins text-[10px] uppercase tracking-[0.2em] text-[#705B49]">
            Designed with Intent. Built with Purpose.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
