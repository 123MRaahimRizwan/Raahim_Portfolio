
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
      icon: <IoMail size={20} />,
      label: "Email",
      value: "raahimrizwantcs@gmail.com",
      href: "mailto:raahimrizwantcs@gmail.com",
    },
    {
      icon: <FaMapPin size={18} />,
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
      className="
        relative isolate overflow-hidden
        bg-[#110907]
        px-4 py-16
        font-poppins
        sm:px-6 sm:py-20
        lg:px-10 lg:py-24
        xl:px-14
      "
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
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
            x: [0, 30, -15, 0],
            y: [0, -20, 15, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute -right-32 -top-32
            h-[280px] w-[280px]
            rounded-full bg-[#A20C0E]/10
            blur-[100px]
            sm:h-[420px] sm:w-[420px]
          "
        />

        <motion.div
          animate={{
            x: [0, -25, 15, 0],
            y: [0, 20, -15, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute -bottom-32 -left-32
            h-[260px] w-[260px]
            rounded-full bg-[#E45B32]/[0.07]
            blur-[100px]
            sm:h-[400px] sm:w-[400px]
          "
        />
      </div>

      <div className="relative mx-auto max-w-6xl">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center sm:mb-16 lg:mb-20"
        >
          <div className="
            mb-5 inline-flex items-center gap-2
            border border-[#503126]
            bg-[#1C100C] px-3 py-2
            text-[10px] font-semibold uppercase
            tracking-[0.18em] text-[#C9A88B]
            sm:mb-6 sm:px-4 sm:text-xs
          ">
            <IoSparkles size={14} className="text-[#E45B32]" />
            Get In Touch
          </div>

          <h1 className="
            text-3xl font-extrabold
            leading-[1.12] tracking-tight
            text-[#E5D9C7]
            sm:text-4xl
            md:text-5xl
            lg:text-6xl
          ">
            Let's Build
            <br />
            Something{" "}
            <span className="
              bg-gradient-to-r
              from-[#A20C0E] via-[#E45B32] to-[#E5A34B]
              bg-clip-text text-transparent
            ">
              Extraordinary.
            </span>
          </h1>

          <p className="
            mx-auto mt-5 max-w-xl
            text-xs leading-6 text-[#A18F79]
            sm:mt-6 sm:text-sm sm:leading-7
            md:text-base
          ">
            Have a project idea, collaboration opportunity, or simply
            want to connect? I'm always open to meaningful conversations
            and ambitious ideas.
          </p>

          <div className="mt-7 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[#503126] sm:w-12" />
            <div className="h-1.5 w-1.5 rotate-45 bg-[#E45B32]" />
            <div className="h-px w-10 bg-[#503126] sm:w-12" />
          </div>
        </motion.div>

        {/* MAIN GRID */}
        <div className="
          grid grid-cols-1 items-stretch
          gap-5 sm:gap-6
          lg:grid-cols-[0.85fr_1.15fr]
          lg:gap-7
        ">

          {/* LEFT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
            className="
              group relative overflow-hidden
              border border-[#503126]/80
              bg-[#1C100C]
              p-5 sm:p-7 lg:p-8
            "
          >
            {/* Decorative accents */}
            <div className="
              pointer-events-none absolute
              -right-10 -top-10
              h-36 w-36 rounded-full
              bg-[#A20C0E]/10 blur-[65px]
            " />

            <div className="
              absolute left-0 top-0
              h-[2px] w-20
              bg-gradient-to-r
              from-[#A20C0E] to-[#E5A34B]
            " />

            <div className="relative z-10">
              <span className="
                text-[9px] font-semibold uppercase
                tracking-[0.22em] text-[#E45B32]
                sm:text-[10px]
              ">
                01 / Let's Connect
              </span>

              <h2 className="
                mt-4 text-xl font-bold
                text-[#E5D9C7]
                sm:text-2xl
                lg:text-[26px]
              ">
                Contact Information
              </h2>

              <p className="
                mt-3 max-w-md
                text-xs leading-6 text-[#A18F79]
                sm:text-sm sm:leading-7
              ">
                I enjoy collaborating on AI products, modern web
                applications, and creative digital experiences that
                push boundaries.
              </p>

              {/* CONTACT DETAILS */}
              <div className="mt-7 space-y-3 sm:mt-9 sm:space-y-4">
                {contactInfo.map((item, idx) => {
                  const Content = (
                    <>
                      <div className="
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        border border-[#503126]
                        bg-[#110907]
                        text-[#E45B32]
                        transition-all duration-300
                        group-hover:border-[#A20C0E]/70
                        group-hover:bg-[#A20C0E]/10
                        sm:h-12 sm:w-12
                      ">
                        {item.icon}
                      </div>

                      <div className="min-w-0">
                        <p className="
                          text-[9px] font-semibold uppercase
                          tracking-[0.18em] text-[#705B49]
                          sm:text-[10px]
                        ">
                          {item.label}
                        </p>

                        <p className="
                          mt-1 break-all text-xs
                          font-medium text-[#E5D9C7]
                          transition-colors
                          group-hover:text-[#E5A34B]
                          sm:text-sm
                        ">
                          {item.value}
                        </p>
                      </div>
                    </>
                  );

                  const className = `
                    group flex min-w-0 items-center
                    gap-3 border border-[#503126]/60
                    bg-[#110907]/70 p-3
                    transition-all duration-300
                    hover:border-[#A20C0E]/50
                    hover:bg-[#24130E]
                    sm:gap-4 sm:p-4
                  `;

                  return item.href ? (
                    <motion.a
                      key={idx}
                      href={item.href}
                      whileHover={{ x: 4 }}
                      className={className}
                    >
                      {Content}
                    </motion.a>
                  ) : (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 4 }}
                      className={className}
                    >
                      {Content}
                    </motion.div>
                  );
                })}
              </div>

              {/* DIVIDER */}
              <div className="my-7 h-px bg-[#503126]/70 sm:my-9" />

              {/* SOCIAL LINKS */}
              <div>
                <p className="
                  text-[9px] font-semibold uppercase
                  tracking-[0.22em] text-[#705B49]
                  sm:text-[10px]
                ">
                  Find Me Elsewhere
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  {socialLinks.map((social, idx) => (
                    <motion.a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.08 }}
                      whileHover={{ y: -4, scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      className="
                        flex h-10 w-10 items-center
                        justify-center border
                        border-[#503126]
                        bg-[#110907]
                        text-[#A18F79]
                        transition-all duration-300
                        hover:border-[#A20C0E]
                        hover:bg-[#A20C0E]/10
                        hover:text-[#E5D9C7]
                        sm:h-11 sm:w-11
                      "
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* BOTTOM NOTE */}
              <div className="
                mt-8 border-l-2 border-[#A20C0E]
                pl-4 sm:mt-10
              ">
                <p className="
                  text-xs leading-6 text-[#A18F79]
                ">
                  Great things begin with a conversation.
                  <span className="block font-medium text-[#E5D9C7]">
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
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
            className="
              relative overflow-hidden
              border border-[#503126]/80
              bg-[#1C100C]
              p-5 sm:p-7 lg:p-8
            "
          >
            <div className="
              absolute right-0 top-0
              h-[2px] w-20
              bg-gradient-to-l
              from-[#E5A34B] to-[#A20C0E]
            " />

            <div className="relative z-10">
              <span className="
                text-[9px] font-semibold uppercase
                tracking-[0.22em] text-[#E45B32]
                sm:text-[10px]
              ">
                02 / Your Message
              </span>

              <h2 className="
                mt-4 text-xl font-bold
                text-[#E5D9C7]
                sm:text-2xl
                lg:text-[26px]
              ">
                Send Me a Message
              </h2>

              <p className="
                mt-3 text-xs leading-6
                text-[#A18F79]
                sm:text-sm sm:leading-7
              ">
                Tell me what you're working on. I'd love to hear about it.
              </p>

              <div className="mt-7 space-y-5 sm:mt-8 sm:space-y-6">

                {/* NAME */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="
                      block text-[10px] font-semibold
                      uppercase tracking-[0.15em]
                      text-[#C9A88B]
                      sm:text-[11px]
                    "
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="
                      w-full min-w-0
                      border border-[#503126]/70
                      bg-[#110907]
                      px-4 py-3.5
                      text-xs text-[#E5D9C7]
                      placeholder:text-[#705B49]
                      outline-none transition-all duration-300
                      focus:border-[#A20C0E]
                      focus:shadow-[0_0_20px_rgba(162,12,14,0.10)]
                      sm:px-5 sm:py-4 sm:text-sm
                    "
                  />
                </div>

                {/* EMAIL */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="
                      block text-[10px] font-semibold
                      uppercase tracking-[0.15em]
                      text-[#C9A88B]
                      sm:text-[11px]
                    "
                  >
                    Your Email
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="
                      w-full min-w-0
                      border border-[#503126]/70
                      bg-[#110907]
                      px-4 py-3.5
                      text-xs text-[#E5D9C7]
                      placeholder:text-[#705B49]
                      outline-none transition-all duration-300
                      focus:border-[#A20C0E]
                      focus:shadow-[0_0_20px_rgba(162,12,14,0.10)]
                      sm:px-5 sm:py-4 sm:text-sm
                    "
                  />
                </div>

                {/* MESSAGE */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="
                      block text-[10px] font-semibold
                      uppercase tracking-[0.15em]
                      text-[#C9A88B]
                      sm:text-[11px]
                    "
                  >
                    Your Message
                  </label>

                  <textarea
                    id="contact-message"
                    rows={5}
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or idea..."
                    className="
                      w-full min-w-0 resize-y
                      border border-[#503126]/70
                      bg-[#110907]
                      px-4 py-3.5
                      text-xs leading-6
                      text-[#E5D9C7]
                      placeholder:text-[#705B49]
                      outline-none transition-all duration-300
                      focus:border-[#A20C0E]
                      focus:shadow-[0_0_20px_rgba(162,12,14,0.10)]
                      sm:px-5 sm:py-4 sm:text-sm
                    "
                  />
                </div>

                {/* STATUS */}
                <AnimatePresence mode="wait">
                  {submitStatus && (
                    <motion.div
                      key={submitStatus}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      role="status"
                      aria-live="polite"
                      className={`
                        border px-4 py-3
                        text-xs leading-6 sm:px-5 sm:py-4 sm:text-sm
                        ${
                          submitStatus === "success"
                            ? "border-emerald-500/30 bg-emerald-500/[0.07] text-emerald-300"
                            : "border-[#A20C0E]/50 bg-[#A20C0E]/[0.08] text-[#E5A19B]"
                        }
                      `}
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
                  whileHover={!isSubmitting ? { y: -2 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                  className="
                    group relative flex w-full
                    items-center justify-center gap-3
                    overflow-hidden
                    bg-[#A20C0E]
                    px-5 py-4
                    text-xs font-semibold
                    tracking-wide text-[#FFF1E5]
                    shadow-[0_8px_30px_rgba(162,12,14,0.18)]
                    transition-all duration-300
                    hover:bg-[#C01818]
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                    sm:py-[18px] sm:text-sm
                  "
                >
                  <span className="
                    absolute inset-0
                    translate-x-[-100%]
                    bg-gradient-to-r
                    from-transparent via-white/10 to-transparent
                    transition-transform duration-700
                    group-hover:translate-x-[100%]
                  " />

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
                    <IoSend size={17} />
                  </motion.span>
                </motion.button>

                <p className="
                  text-center text-[9px]
                  uppercase tracking-[0.12em]
                  text-[#705B49]
                  sm:text-[10px] sm:tracking-[0.15em]
                ">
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
          className="
            mt-12 flex flex-col
            items-center justify-between
            gap-3 border-t border-[#503126]/70
            pt-6 text-center
            sm:mt-16 sm:flex-row
            sm:pt-7 sm:text-left
          "
        >
          <p className="
            text-[9px] uppercase
            tracking-[0.15em] text-[#705B49]
            sm:text-[10px] sm:tracking-[0.2em]
          ">
            © {new Date().getFullYear()} · All Rights Reserved
          </p>

          <p className="
            text-[9px] uppercase
            tracking-[0.15em] text-[#705B49]
            sm:text-[10px] sm:tracking-[0.2em]
          ">
            Designed with Intent. Built with Purpose.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
