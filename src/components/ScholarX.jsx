import React from "react";
import { motion } from "framer-motion";
import {
    Sparkles,
    BrainCircuit,
    FileText,
    Database,
    Search,
    ShieldCheck,
    Server,
    Code2,
    Layers3,
    Workflow,
    ChartNoAxesCombined,
    LockKeyhole,
    Cpu,
    ArrowUpRight,
    Award,
    Network,
} from "lucide-react";

const technologies = [
    "Python",
    "FastAPI",
    "PyMuPDF",
    "Sentence Transformers",
    "all-MiniLM-L6-v2",
    "Qdrant",
    "PostgreSQL",
    "Docker",
    "vLLM",
    "RAGAS",
    "Gemini API",
];

const architecture = [
    {
        number: "01",
        title: "Document Ingestion",
        description:
            "Academic PDFs are processed and their text is extracted using PyMuPDF.",
        icon: FileText,
        color: "#E45B32",
    },
    {
        number: "02",
        title: "Chunking & Embeddings",
        description:
            "Extracted content is divided into manageable chunks and transformed into vector embeddings.",
        icon: Layers3,
        color: "#E5A34B",
    },
    {
        number: "03",
        title: "Semantic Retrieval",
        description:
            "Qdrant retrieves relevant document passages using semantic similarity.",
        icon: Database,
        color: "#C21817",
    },
    {
        number: "04",
        title: "Grounded Responses",
        description:
            "Retrieved context is used to support question answering through the RAG pipeline.",
        icon: BrainCircuit,
        color: "#E45B32",
    },
];

const contributions = [
    {
        title: "Document Processing",
        description:
            "Worked on the document-processing pipeline, including PDF text extraction and preparation for downstream retrieval.",
        icon: FileText,
        tag: "Ingestion",
    },
    {
        title: "Semantic Search",
        description:
            "Worked with Sentence Transformers and Qdrant to represent document chunks and retrieve semantically relevant context.",
        icon: Search,
        tag: "Retrieval",
    },
    {
        title: "Retrieval-Augmented Generation",
        description:
            "Focused on connecting retrieved document context with language-model responses to support document-grounded question answering.",
        icon: BrainCircuit,
        tag: "Core Contribution",
    },
    {
        title: "Context & Access",
        description:
            "Worked within a system that applies user-level ownership filtering to keep document retrieval scoped to the relevant user.",
        icon: LockKeyhole,
        tag: "Access Control",
    },
];

const evaluation = [
    {
        name: "Faithfulness",
        score: 93.68,
        value: "0.9368",
        description:
            "Measures how consistently generated answers are supported by retrieved context.",
        color: "#E45B32",
    },
    {
        name: "Context Recall",
        score: 43.32,
        value: "0.4332",
        description:
            "Measures how much of the relevant reference information is retrieved.",
        color: "#E5A34B",
    },
    {
        name: "Answer Relevancy",
        score: 54.1,
        value: "0.5410",
        description:
            "Measures how relevant generated answers are to the questions asked.",
        color: "#C21817",
    },
    {
        name: "Factual Correctness F1",
        score: 30.29,
        value: "0.3029",
        description:
            "Evaluates factual agreement between generated answers and reference answers.",
        color: "#B85A27",
    },
];

const projectStatus = [
    {
        title: "Core RAG Pipeline",
        status: "Developed",
        description:
            "PDF processing, chunking, embeddings, vector retrieval, and context-grounded question answering.",
        icon: BrainCircuit,
        active: true,
    },
    {
        title: "Local Infrastructure",
        status: "Provisioned",
        description:
            "Local infrastructure includes PostgreSQL, Qdrant, and a provisioned vLLM model server.",
        icon: Server,
        active: true,
    },
    {
        title: "Extended Research Features",
        status: "In Development",
        description:
            "Broader platform capabilities include multi-paper comparison, citation analysis, and an academic writing environment.",
        icon: Workflow,
        active: false,
    },
];

const SectionLabel = ({ children }) => (
    <div className="mb-5 inline-flex items-center gap-2 border border-[#503126] bg-[#1C100C]/80 px-3 py-2 sm:mb-6 sm:px-4">
        <Sparkles size={13} className="text-[#E45B32]" />
        <span className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#C9A88B] sm:text-[10px] sm:tracking-[0.2em]">
            {children}
        </span>
    </div>
);

const SectionHeading = ({ eyebrow, title, accent, description }) => (
    <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65 }}
        className="mb-9 text-center sm:mb-12"
    >
        {eyebrow && (
            <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E45B32] sm:text-[10px]">
                {eyebrow}
            </p>
        )}

        <h3 className="text-2xl font-black leading-tight tracking-[-0.04em] text-[#E5D9C7] sm:text-3xl md:text-4xl">
            {title}{" "}
            <span className="bg-gradient-to-r from-[#E45B32] via-[#B41413] to-[#E5A34B] bg-clip-text text-transparent">
                {accent}
            </span>
        </h3>

        {description && (
            <p className="mx-auto mt-4 max-w-2xl text-xs leading-6 text-[#A18F79] sm:text-sm sm:leading-7">
                {description}
            </p>
        )}
    </motion.div>
);

const ScholarX = () => {
    return (
        <section
            id="scholarx"
            className="relative isolate overflow-hidden bg-[#110907] px-4 py-16 font-poppins sm:px-6 sm:py-20 lg:px-10 lg:py-24 xl:px-14"
        >
            {/* BACKGROUND ACCENTS */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -left-40 top-20 h-[320px] w-[320px] rounded-full bg-[#A20C0E]/[0.08] blur-[110px] sm:h-[420px] sm:w-[420px]" />

                <div className="absolute -bottom-20 -right-40 h-[300px] w-[300px] rounded-full bg-[#B85A27]/[0.07] blur-[110px] sm:h-[400px] sm:w-[400px]" />

                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage:
                            "linear-gradient(#E5D9C7 1px, transparent 1px), linear-gradient(90deg, #E5D9C7 1px, transparent 1px)",
                        backgroundSize: "65px 65px",
                    }}
                />

                <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#7B261C]/50 to-transparent" />
            </div>

            <div className="relative z-10 mx-auto w-full max-w-6xl">
                {/* SECTION HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.65 }}
                    className="mb-12 flex flex-col items-center text-center sm:mb-16"
                >
                    <SectionLabel>Final Year Design Project</SectionLabel>

                    <h2 className="max-w-4xl text-3xl font-black leading-[1.08] tracking-[-0.05em] text-[#E5D9C7] sm:text-4xl md:text-5xl lg:text-6xl">
                        Building the Future of
                        <br />
                        <span className="bg-gradient-to-r from-[#E45B32] via-[#B41413] to-[#E5A34B] bg-clip-text text-transparent">
                            Academic Research.
                        </span>
                    </h2>

                    <p className="mt-5 max-w-2xl text-xs leading-6 text-[#A18F79] sm:mt-6 sm:text-sm sm:leading-7">
                        Designing a locally hosted, SLM-powered platform that brings
                        intelligent document understanding and AI-assisted academic
                        research into one unified environment.
                    </p>

                    <div className="mt-7 flex items-center gap-3">
                        <div className="h-px w-8 bg-[#503126] sm:w-12" />
                        <Award size={17} className="text-[#E45B32]" />
                        <div className="h-px w-8 bg-[#503126] sm:w-12" />
                    </div>
                </motion.div>

                {/* PROJECT OVERVIEW */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.65 }}
                    className="relative overflow-hidden border border-[#503126] bg-[#1C100C]/80"
                >
                    <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-[#A20C0E]/[0.10] blur-[80px]" />

                    <div className="relative grid grid-cols-1 gap-8 p-5 sm:p-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:p-10">
                        <div className="flex flex-col justify-center">
                            <div className="mb-5 flex flex-wrap items-center gap-2">
                                <span className="border border-[#7B261C]/60 bg-[#A20C0E]/10 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#E45B32]">
                                    ScholarX
                                </span>

                                <span className="border border-[#503126] px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-[#A18F79]">
                                    Academic Research Platform
                                </span>
                            </div>

                            <h3 className="text-2xl font-black leading-tight tracking-[-0.04em] text-[#E5D9C7] sm:text-3xl">
                                Design & Development of a
                                <span className="text-[#E45B32]"> Locally Hosted </span>
                                SLM-Powered Platform for End-to-End Academic Research
                            </h3>

                            <p className="mt-5 text-xs leading-7 text-[#A18F79] sm:text-sm">
                                ScholarX is our Final Year Design Project at NED University.
                                The platform aims to simplify academic research by combining
                                document understanding, semantic retrieval, and AI-assisted
                                research workflows.
                            </p>

                            <div className="mt-7 grid grid-cols-2 gap-3">
                                <div className="border-l-2 border-[#A20C0E] bg-[#110907]/70 p-3 sm:p-4">
                                    <p className="text-[9px] uppercase tracking-[0.16em] text-[#806B57]">
                                        Project Focus
                                    </p>
                                    <p className="mt-2 text-xs font-semibold text-[#E5D9C7] sm:text-sm">
                                        Applied AI & RAG
                                    </p>
                                </div>

                                <div className="border-l-2 border-[#E5A34B] bg-[#110907]/70 p-3 sm:p-4">
                                    <p className="text-[9px] uppercase tracking-[0.16em] text-[#806B57]">
                                        My Contribution
                                    </p>
                                    <p className="mt-2 text-xs font-semibold text-[#E5D9C7] sm:text-sm">
                                        RAG Pipeline
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* PROJECT VISUAL */}
                        <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden border border-[#503126]/80 bg-[#110907] p-5 sm:min-h-[300px] sm:p-8">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(162,12,14,0.13),transparent_65%)]" />

                            <div className="relative flex w-full max-w-sm flex-col items-center">
                                <div className="flex h-16 w-16 items-center justify-center border border-[#A20C0E]/50 bg-[#A20C0E]/10 shadow-[0_0_35px_rgba(162,12,14,0.16)] sm:h-20 sm:w-20">
                                    <BrainCircuit size={34} className="text-[#E45B32] sm:h-10 sm:w-10" />
                                </div>

                                <p className="mt-4 text-sm font-bold tracking-wide text-[#E5D9C7] sm:text-base">
                                    ScholarX
                                </p>
                                <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#806B57]">
                                    Intelligent Research Ecosystem
                                </p>

                                <div className="my-5 h-8 w-px bg-gradient-to-b from-[#A20C0E] to-[#503126]" />

                                <div className="grid w-full grid-cols-3 gap-2">
                                    {[
                                        { icon: FileText, label: "Documents" },
                                        { icon: Database, label: "Retrieval" },
                                        { icon: BrainCircuit, label: "AI Engine" },
                                    ].map((item) => (
                                        <div
                                            key={item.label}
                                            className="flex flex-col items-center gap-2 border border-[#503126] bg-[#1C100C] px-2 py-4"
                                        >
                                            <item.icon size={19} className="text-[#E45B32]" />
                                            <span className="text-center text-[8px] font-medium text-[#A18F79] sm:text-[9px]">
                                                {item.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* PERSONAL CONTRIBUTION */}
                <div className="mt-20 sm:mt-24">
                    <SectionHeading
                        eyebrow="My Role & Engineering Work"
                        title="Where I"
                        accent="Contributed."
                        description="My primary technical contribution to ScholarX has been the Retrieval-Augmented Generation pipeline, connecting academic documents with context-aware AI responses."
                    />

                    <div className="mb-6 flex items-center gap-2 border-b border-[#503126]/70 pb-3">
                        <span className="h-1.5 w-1.5 bg-[#C21817]" />
                        <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#A18F79] sm:text-[10px]">
                            Individual Technical Contribution
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
                        {contributions.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 22 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.5, delay: index * 0.08 }}
                                    whileHover={{ y: -4 }}
                                    className="group relative overflow-hidden border border-[#503126] bg-[#1C100C]/75 p-5 transition-colors duration-300 hover:border-[#8B3828] sm:p-6"
                                >
                                    <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[#A20C0E]/[0.07] blur-[45px] transition-opacity group-hover:opacity-100" />

                                    <div className="relative">
                                        <div className="mb-5 flex items-center justify-between">
                                            <div className="flex h-10 w-10 items-center justify-center border border-[#7B261C]/50 bg-[#A20C0E]/10">
                                                <Icon size={19} className="text-[#E45B32]" />
                                            </div>

                                            <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-[#806B57] sm:text-[9px]">
                                                {item.tag}
                                            </span>
                                        </div>

                                        <h4 className="text-base font-bold text-[#E5D9C7] sm:text-lg">
                                            {item.title}
                                        </h4>

                                        <p className="mt-3 text-xs leading-6 text-[#A18F79]">
                                            {item.description}
                                        </p>

                                        <div className="mt-5 h-px w-10 bg-gradient-to-r from-[#E45B32] to-transparent" />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* RAG ARCHITECTURE */}
                <div className="mt-20 sm:mt-24">
                    <SectionHeading
                        eyebrow="System Architecture"
                        title="Inside the"
                        accent="RAG Pipeline."
                        description="A simplified view of how academic documents move through the retrieval-augmented generation workflow."
                    />

                    <div className="relative border border-[#503126] bg-[#1C100C]/65 p-5 sm:p-7 lg:p-9">
                        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#A20C0E]/70 to-transparent" />

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                            {architecture.map((step, index) => {
                                const Icon = step.icon;

                                return (
                                    <motion.div
                                        key={step.number}
                                        initial={{ opacity: 0, y: 18 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="relative flex flex-col border border-[#503126]/70 bg-[#110907]/65 p-5 sm:p-5 lg:border-y-0 lg:border-l-0 lg:border-r lg:last:border-r-0"
                                    >
                                        <div className="mb-6 flex items-center justify-between">
                                            <span className="text-[10px] font-semibold tracking-[0.15em] text-[#806B57]">
                                                / {step.number}
                                            </span>

                                            <Icon size={21} style={{ color: step.color }} />
                                        </div>

                                        <h4 className="text-sm font-bold text-[#E5D9C7]">
                                            {step.title}
                                        </h4>

                                        <p className="mt-3 text-[11px] leading-6 text-[#A18F79]">
                                            {step.description}
                                        </p>

                                        {index !== architecture.length - 1 && (
                                            <div className="mt-5 hidden items-center justify-end lg:flex">
                                                <ArrowUpRight
                                                    size={15}
                                                    className="text-[#A20C0E]"
                                                />
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 border-t border-[#503126]/70 pt-5">
                            <Network size={15} className="text-[#E45B32]" />
                            <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#806B57]">
                                Document Processing
                            </span>
                            <span className="text-[#503126]">→</span>
                            <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#806B57]">
                                Vector Retrieval
                            </span>
                            <span className="text-[#503126]">→</span>
                            <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#E45B32]">
                                Context-Grounded Generation
                            </span>
                        </div>
                    </div>
                </div>

                {/* EVALUATION */}
                <div className="mt-20 sm:mt-24">
                    <SectionHeading
                        eyebrow="Prototype Evaluation"
                        title="Measuring"
                        accent="RAG Performance."
                        description="RAGAS evaluation results reported in the project's mid-year report. Each metric measures a different aspect of retrieval and answer quality."
                    />

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {evaluation.map((metric, index) => (
                            <motion.div
                                key={metric.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                className="border border-[#503126] bg-[#1C100C]/75 p-5 sm:p-6"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h4 className="text-sm font-bold text-[#E5D9C7]">
                                            {metric.name}
                                        </h4>
                                        <p className="mt-1 text-[9px] tracking-wide text-[#806B57]">
                                            RAGAS METRIC
                                        </p>
                                    </div>

                                    <span className="text-xl font-black tabular-nums text-[#E5D9C7] sm:text-2xl">
                                        {metric.score.toFixed(2)}%
                                    </span>
                                </div>

                                <div className="mt-5 h-1.5 overflow-hidden bg-[#110907]">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${metric.score}%` }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 1,
                                            delay: 0.2 + index * 0.1,
                                            ease: "easeOut",
                                        }}
                                        className="h-full"
                                        style={{ backgroundColor: metric.color }}
                                    />
                                </div>

                                <p className="mt-4 text-[11px] leading-6 text-[#A18F79]">
                                    {metric.description}
                                </p>

                                <div className="mt-3 border-t border-[#503126]/60 pt-3">
                                    <span className="text-[9px] text-[#806B57]">
                                        Reported mean:{" "}
                                        <span className="font-semibold text-[#C9A88B]">
                                            {metric.value}
                                        </span>
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-5 border-l-2 border-[#E5A34B] bg-[#1C100C]/65 p-4 sm:p-5">
                        <div className="flex items-start gap-3">
                            <ChartNoAxesCombined
                                size={19}
                                className="mt-0.5 shrink-0 text-[#E5A34B]"
                            />

                            <div>
                                <h4 className="text-xs font-bold text-[#E5D9C7] sm:text-sm">
                                    What these results tell us
                                </h4>

                                <p className="mt-2 text-[11px] leading-6 text-[#A18F79] sm:text-xs">
                                    The prototype demonstrates strong faithfulness to retrieved
                                    context, while context recall, answer relevancy, and factual
                                    correctness leave considerable room for improvement. These
                                    are individual evaluation metrics, not an overall system
                                    accuracy score.
                                </p>

                                <p className="mt-2 text-[9px] leading-5 text-[#806B57]">
                                    Source: ScholarX mid-year report. Metric sample counts varied
                                    between 225 and 228.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* TECHNOLOGY STACK */}
                <div className="mt-20 sm:mt-24">
                    <SectionHeading
                        eyebrow="Engineering Stack"
                        title="Tools Behind"
                        accent="The System."
                        description="The technologies used across document processing, retrieval, backend development, infrastructure, and evaluation."
                    />

                    <div className="border border-[#503126] bg-[#1C100C]/65 p-5 sm:p-7 lg:p-8">
                        <div className="mb-5 flex items-center gap-2">
                            <Code2 size={17} className="text-[#E45B32]" />
                            <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#A18F79]">
                                Technologies & Frameworks
                            </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {technologies.map((technology, index) => (
                                <motion.span
                                    key={technology}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.3, delay: index * 0.035 }}
                                    whileHover={{ y: -2 }}
                                    className="border border-[#503126] bg-[#110907] px-3 py-2 text-[10px] font-medium text-[#C9A88B] transition-colors duration-300 hover:border-[#A20C0E] hover:text-[#E45B32] sm:px-4 sm:text-xs"
                                >
                                    {technology}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* DEVELOPMENT STATUS */}
                <div className="mt-20 sm:mt-24">
                    <SectionHeading
                        eyebrow="Project Development"
                        title="Built So Far."
                        accent="What's Next."
                        description="A distinction between the core work documented in the project report, provisioned infrastructure, and the broader platform capabilities being developed."
                    />

                    <div className="space-y-3">
                        {projectStatus.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, x: -15 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.5, delay: index * 0.08 }}
                                    className="flex flex-col gap-4 border border-[#503126] bg-[#1C100C]/70 p-4 sm:flex-row sm:items-center sm:p-5"
                                >
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#503126] bg-[#110907]">
                                        <Icon size={19} className="text-[#E45B32]" />
                                    </div>

                                    <div className="flex-1">
                                        <h4 className="text-sm font-bold text-[#E5D9C7]">
                                            {item.title}
                                        </h4>

                                        <p className="mt-1 text-[11px] leading-6 text-[#A18F79]">
                                            {item.description}
                                        </p>
                                    </div>

                                    <span
                                        className={`w-fit shrink-0 border px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.15em] ${item.active
                                                ? "border-[#7B261C]/60 bg-[#A20C0E]/10 text-[#E45B32]"
                                                : "border-[#503126] bg-[#110907] text-[#A18F79]"
                                            }`}
                                    >
                                        {item.status}
                                    </span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* TECHNICAL TRANSPARENCY */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.6 }}
                    className="relative mt-12 overflow-hidden border border-[#503126] bg-[#1C100C]/75 p-5 sm:mt-16 sm:p-7"
                >
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#A20C0E]/[0.08] blur-[65px]" />

                    <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#7B261C]/50 bg-[#A20C0E]/10">
                            <ShieldCheck size={20} className="text-[#E45B32]" />
                        </div>

                        <div>
                            <h4 className="text-sm font-bold text-[#E5D9C7]">
                                An Important Note on Local Deployment
                            </h4>

                            <p className="mt-3 text-[11px] leading-6 text-[#A18F79] sm:text-xs">
                                Local infrastructure has been provisioned for the database,
                                vector store, and vLLM model server. However, the current
                                answer-generation and evaluation workflow uses the external
                                Gemini API. Achieving a fully campus-hosted, end-to-end
                                inference and data boundary remains a development objective.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* FOOTER */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:mt-16"
                >
                    <div className="h-px w-7 bg-[#503126] sm:w-10" />

                    <span className="text-center text-[8px] font-medium uppercase tracking-[0.19em] text-[#705B49] sm:text-[9px] sm:tracking-[0.25em]">
                        Research · Retrieval · Intelligence
                    </span>

                    <div className="h-px w-7 bg-[#503126] sm:w-10" />
                </motion.div>
            </div>
        </section>
    );
};

export default ScholarX;