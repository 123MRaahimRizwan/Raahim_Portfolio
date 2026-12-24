
import CertificationCard from "./CertificationCard";
import { motion } from "framer-motion";
import { Sparkles, Award } from "lucide-react";

const certifications = [
  {
    title: "Google AI Professional",
    issuer: "Google",
    date: "2026",
    image: "/certificates/google_ai_certificate.jpg",
    description:
      "Comprehensive training in Google's AI ecosystem, including Gemini, Google AI Studio, and practical AI application development.",
    certificateLink:
      "https://coursera.org/share/08c0405a1539f93a17e5d3ceac0ae8aa",
  },
  {
    title: "Simplilearn Data Structures and Algorithms",
    issuer: "Simplilearn",
    date: "2024",
    image: "/certificates/simplilearn_data_structures.jpg",
    description:
      "Comprehensive training in data structures, covering arrays, linked lists, stacks, queues, trees, graphs, hashing, and algorithmic problem-solving.",
    certificateLink: "/certificates/simplilearn_dsa_certificate.pdf",
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "Great Learning",
    date: "2023",
    image: "/certificates/introduction_to_ai.png",
    description:
      "Built a strong foundation in artificial intelligence, exploring core AI concepts, machine learning, and practical industry use cases.",
    certificateLink: "/certificates/Introduction_to_AI.pdf",
  },
  {
    title: "Python for Data Science",
    issuer: "Great Learning",
    date: "2023",
    image: "/certificates/python_for_data_science.png",
    description:
      "Developed practical skills in Python for data science, including data analysis, visualization, and preprocessing using industry-standard libraries.",
    certificateLink: "/certificates/Python_for_Data_Science.pdf",
  },
  {
    title: "Introduction to Ethical Hacking",
    issuer: "Great Learning",
    date: "2023",
    image: "/certificates/introduction_to_ethical_hacking.png",
    description:
      "Comprehensive introduction to ethical hacking, covering cybersecurity fundamentals, vulnerability assessment, network security, and ethical penetration testing concepts.",
    certificateLink: "/certificates/Introduction_to_Ethical_Hacking.pdf",
  },
  {
    title: "Python for Machine Learning and Data Science",
    issuer: "Great Learning",
    date: "2023",
    image: "/certificates/python_for_machine_learning_and_data_science.png",
    description:
      "Comprehensive training in Python for machine learning and data science, covering data preprocessing, model development, evaluation, and practical AI workflows using Python.",
    certificateLink:
      "/certificates/Python_for_Data_Science_and_Machine_Learning.pdf",
  },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="
        relative isolate overflow-hidden
        bg-[#110907]
        px-4 py-16
        sm:px-6 sm:py-20
        lg:px-10 lg:py-24
        xl:px-14
        font-poppins
      "
    >
      {/* BACKGROUND ACCENTS */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="
          absolute -left-40 top-16
          h-[320px] w-[320px]
          rounded-full bg-[#A20C0E]/[0.08]
          blur-[110px]
          sm:h-[420px] sm:w-[420px]
        " />

        <div className="
          absolute -bottom-20 -right-40
          h-[300px] w-[300px]
          rounded-full bg-[#B85A27]/[0.07]
          blur-[110px]
          sm:h-[400px] sm:w-[400px]
        " />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(#E5D9C7 1px, transparent 1px), linear-gradient(90deg, #E5D9C7 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        <div className="
          absolute left-0 top-0 h-px w-full
          bg-gradient-to-r
          from-transparent via-[#7B261C]/50 to-transparent
        " />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="
            mb-10 flex flex-col items-center
            text-center sm:mb-14 lg:mb-16
          "
        >
          {/* Chapter label */}
          <div className="
            mb-5 flex items-center gap-2
            border border-[#503126]
            bg-[#1C100C]/80
            px-3 py-2
            sm:mb-6 sm:px-4
          ">
            <Sparkles size={13} className="text-[#E45B32]" />

            <span className="
              text-[9px] font-semibold
              uppercase tracking-[0.17em]
              text-[#C9A88B] sm:text-[10px]
              sm:tracking-[0.2em]
            ">
              Learning & Development
            </span>
          </div>

          {/* Heading */}
          <h2 className="
            font-poppins
            text-3xl font-black
            leading-[1.08] tracking-[-0.05em]
            text-[#E5D9C7]
            sm:text-4xl
            md:text-5xl
            lg:text-6xl
          ">
            Credentials
            <br />
            <span className="
              text-transparent bg-clip-text
              bg-gradient-to-r
              from-[#E45B32] via-[#B41413] to-[#E5A34B]
            ">
              That Build Me.
            </span>
          </h2>

          {/* Description */}
          <p className="
            mt-5 max-w-xl
            font-poppins text-xs
            leading-6 text-[#A18F79]
            sm:mt-6 sm:text-sm sm:leading-7
          ">
            A collection of certifications reflecting my continued
            exploration of artificial intelligence, data science,
            software engineering, and cybersecurity.
          </p>

          {/* Decorative divider */}
          <div className="
            mt-6 flex items-center gap-3
            sm:mt-8
          ">
            <div className="h-px w-8 bg-[#503126] sm:w-12" />
            <Award size={17} className="text-[#E45B32]" />
            <div className="h-px w-8 bg-[#503126] sm:w-12" />
          </div>
        </motion.div>

        {/* CERTIFICATION COUNT */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="
            mb-5 flex flex-wrap
            items-center justify-between
            gap-3 border-b border-[#503126]/70
            pb-3 sm:mb-7 sm:pb-4
          "
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-[#C21817]" />

            <span className="
              font-poppins text-[9px]
              font-semibold uppercase
              tracking-[0.17em] text-[#A18F79]
              sm:text-[10px] sm:tracking-[0.2em]
            ">
              Selected Certifications
            </span>
          </div>

          <span className="
            font-poppins text-xs
            font-semibold tabular-nums
            tracking-wider text-[#E45B32]
            sm:text-sm
          ">
            {String(certifications.length).padStart(2, "0")} / 06
          </span>
        </motion.div>

        {/* CERTIFICATION GRID */}
        <div className="
          grid grid-cols-1
          gap-4
          sm:grid-cols-2 sm:gap-5
          lg:grid-cols-3 lg:gap-6
        ">
          {certifications.map((certificate, index) => (
            <CertificationCard
              key={certificate.title}
              {...certificate}
              index={index}
            />
          ))}
        </div>

        {/* FOOTER */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="
            mt-10 flex flex-wrap
            items-center justify-center
            gap-3 sm:mt-14
          "
        >
          <div className="h-px w-7 bg-[#503126] sm:w-10" />

          <span className="
            font-poppins text-[8px]
            font-medium uppercase
            tracking-[0.19em] text-[#705B49]
            sm:text-[9px] sm:tracking-[0.25em]
          ">
            Always Learning · Always Building
          </span>

          <div className="h-px w-7 bg-[#503126] sm:w-10" />
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
