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
      className="relative overflow-hidden bg-[#110907] px-6 py-28 md:px-12 md:py-36"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-180px] top-20 h-[400px] w-[400px] rounded-full bg-[#A20C0E]/[0.07] blur-[130px]" />
        <div className="absolute bottom-0 right-[-150px] h-[350px] w-[350px] rounded-full bg-[#A20C0E]/[0.05] blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(#E5D9C7 1px, transparent 1px), linear-gradient(90deg, #E5D9C7 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col items-center text-center md:mb-20"
        >
          <div className="mb-7 inline-flex items-center gap-2 border border-[#503126] bg-[#1C100C] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A88B]">
            <Sparkles size={14} className="text-[#B41413]" />
            Learning & Development
          </div>

          <h2 className="font-poppins text-5xl font-extrabold leading-[1.05] tracking-tight text-[#E5D9C7] md:text-7xl">
            Credentials
            <br />
            <span className="text-[#A20C0E]">That Build Me.</span>
          </h2>

          <p className="mt-7 max-w-xl font-poppins text-sm leading-7 text-[#A18F79] md:text-base">
            A collection of certifications reflecting my continued
            exploration of artificial intelligence, data science,
            software engineering, and cybersecurity.
          </p>

          <div className="mt-9 flex items-center gap-3">
            <div className="h-px w-12 bg-[#503126]" />
            <Award size={19} className="text-[#B41413]" />
            <div className="h-px w-12 bg-[#503126]" />
          </div>
        </motion.div>

        {/* Certification count */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center justify-between border-b border-[#503126]/70 pb-4"
        >
          <span className="font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-[#A18F79]">
            Selected Certifications
          </span>

          <span className="font-poppins text-sm font-semibold tabular-nums text-[#B41413]">
            0{certifications.length} / 06
          </span>
        </motion.div>

        {/* Certification grid */}
        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certificate, index) => (
            <motion.div
              key={certificate.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.55,
                delay: (index % 3) * 0.1,
              }}
            >
              <CertificationCard
                {...certificate}
                index={index}
              />
            </motion.div>
          ))}
        </div>

        {/* Footer detail */}
        <div className="mt-16 flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-[#503126]" />
          <span className="font-poppins text-[10px] font-medium uppercase tracking-[0.25em] text-[#705B49]">
            Always Learning · Always Building
          </span>
          <div className="h-px w-10 bg-[#503126]" />
        </div>
      </div>
    </section>
  );
};

export default Certifications;
