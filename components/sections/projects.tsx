"use client";
import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { SectionHeader } from "@/components/ui/section-header";
import { BrutalChip } from "@/components/ui/brutal";
import { cn } from "@/lib/utils";

interface Project {
  name: string;
  tagline: string;
  badge?: string;
  flagship?: boolean;
  accent: string;
  accentText: string;
  repo?: string;
  demo?: string;
  problem: string;
  built: string;
  stats: string[];
  stack: string[];
}

const PROJECTS: Project[] = [
  {
    name: "RA-CapBAC",
    tagline: "Risk-Adaptive Security for Agentic AI",
    badge: "FLAGSHIP · MSc DISSERTATION",
    flagship: true,
    accent: "bg-rose-500",
    accentText: "text-rose-500",
    repo: "https://github.com/veera-vsn/ra-capbac",
    problem:
      "LLM agents that call tools can be hijacked by indirect prompt injection — malicious instructions hidden in the data they read. Naive defences block the attack by blocking the agent: security 100%, usefulness 0%.",
    built:
      "A runtime risk-scoring gate that evaluates every tool call before execution, combining semantic similarity, data-provenance trust and per-tool sensitivity into a weighted risk score (R = w₁·C + w₂·D + w₃·S). High-risk calls are blocked or routed to a human; low-risk calls proceed — so the agent stays useful.",
    stats: [
      "Attacks: 43.3% → 4.8%",
      "63% benign tasks preserved",
      "187 adversarial attacks tested",
      "McNemar's p = 0.00024",
    ],
    stack: ["Python", "ReAct LLM agents", "sentence-transformers", "AgentDojo", "Statistical testing"],
  },
  {
    name: "RAGSentry",
    tagline: "Evaluation-Driven RAG Platform",
    badge: "IN ACTIVE DEVELOPMENT",
    accent: "bg-blue-500",
    accentText: "text-blue-500",
    repo: "https://github.com/veera-vsn/RAGSentry",
    problem:
      "Most RAG demos are vibes-based: retrieve something, generate something, hope it's right. Without evaluation you can't tell a retrieval failure from a generation failure — or prove the system improved.",
    built:
      "An end-to-end RAG pipeline — ingest → chunk → embed → store → retrieve → generate → cite — benchmarked against RAGBench, which separates retrieval errors from generation errors. BGE-M3 dense retrieval in pgvector with HNSW indexing, swappable Anthropic/OpenAI generation, and a grounding-enforced, citation-required prompt.",
    stats: [
      "Benchmarked on RAGBench",
      "Docker-Compose local dev",
      "Least-privilege AWS IAM",
      "Formal ADRs + challenge log",
    ],
    stack: ["Python", "PostgreSQL/pgvector", "BGE-M3", "Anthropic & OpenAI APIs", "Docker", "AWS IAM"],
  },
  {
    name: "EvidenceOS",
    tagline: "AI Compliance Copilot",
    badge: "DEPLOYED · AWS + VERCEL",
    accent: "bg-purple-500",
    accentText: "text-purple-500",
    repo: "https://github.com/veera-vsn/EvidenceOS",
    demo: "https://evidenceos-web.vercel.app/",
    problem:
      "Compliance teams extract structured data from unstructured vendor contracts by hand — slow, error-prone, and un-auditable. Pure-LLM extraction is fast but can't be trusted with compliance decisions.",
    built:
      "A production LLM extraction pipeline parsing vendor contracts (PDF/DOCX/XLSX, with OCR) into structured, confidence-scored fields — every call traced in Langfuse. AI inference is separated from compliance decisions: a deterministic engine of 42 business rules independently validates every AI-extracted value, and human review is enforced before export.",
    stats: [
      "42-rule validation engine",
      "77 passing tests",
      "Row-Level Security",
      "GDPR / EU data residency",
    ],
    stack: ["Python", "FastAPI", "GPT-4o-mini", "Langfuse", "Next.js/TypeScript", "Supabase", "AWS", "Vercel"],
  },
  {
    name: "Flood Early-Warning",
    tagline: "Comparative ML/DL Study on Rare Events",
    accent: "bg-green-600",
    accentText: "text-green-600",
    repo: "https://github.com/veera-vsn/urban_flood_prediction_ML_comparision",
    problem:
      "Flood events are rare (1 in 19 in this data), which breaks naive classifiers — a model that always says \"no flood\" is 95% accurate and completely useless. Early warning needs high recall hours before the event.",
    built:
      "A 252,839-row time-series pipeline from 30 years of sensor data, engineering 32 leakage-audited features to forecast floods 6 hours ahead. Random Forest, SVM and LSTM benchmarked on the imbalanced dataset with threshold tuning, overfitting diagnostics, error analysis and ROC/PR curves.",
    stats: [
      "0.942 ROC-AUC (LSTM)",
      "86.6% recall",
      "252,839 rows · 30 years",
      "32 leakage-audited features",
    ],
    stack: ["Python", "scikit-learn", "PyTorch", "Pandas", "NumPy"],
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 15, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), springConfig);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: (index % 2) * 0.15 }}
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={(e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        mouseX.set((e.clientX - (rect.x + rect.width / 2)) / rect.width);
        mouseY.set((e.clientY - (rect.y + rect.height / 2)) / rect.height);
      }}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      className="relative bg-white rounded-xl p-5 sm:p-6 border-4 border-black
        shadow-[6px_6px_0px_0px_rgba(0,0,0,0.9)]
        hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.9)]
        transition-shadow duration-200 flex flex-col"
    >
      {project.flagship && (
        <motion.div
          className="absolute -top-4 -right-3 sm:-right-4 w-14 h-14 bg-rose-500 rounded-full
            flex items-center justify-center border-2 border-black
            shadow-[3px_3px_0px_0px_rgba(0,0,0,0.9)] text-white"
          animate={{ rotate: [0, 10, 0, -10, 0], y: [0, -4, 4, -2, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: [0.76, 0, 0.24, 1] }}
        >
          <Star size={22} fill="white" />
        </motion.div>
      )}

      <div className="mb-4">
        <h3 className="text-xl sm:text-2xl font-bold text-black">{project.name}</h3>
        <p className={cn("font-bold text-sm", project.accentText)}>{project.tagline}</p>
        {project.badge && (
          <motion.span
            className={cn(
              "mt-2 inline-block px-3 py-1 text-white font-bold rounded-md text-xs border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)]",
              project.accent
            )}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {project.badge}
          </motion.span>
        )}
      </div>

      <div className="space-y-3 mb-4 text-sm font-medium text-gray-700 leading-relaxed">
        <p>
          <span className="font-bold text-black">Problem. </span>
          {project.problem}
        </p>
        <p>
          <span className="font-bold text-black">What I built. </span>
          {project.built}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.stats.map((stat) => (
          <span
            key={stat}
            className={cn(
              "px-2.5 py-1 text-white font-bold text-xs rounded-md border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)]",
              project.accent
            )}
          >
            {stat}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {project.stack.map((tech) => (
          <BrutalChip key={tech}>{tech}</BrutalChip>
        ))}
      </div>

      <div className="mt-auto flex flex-col sm:flex-row gap-3">
        <motion.a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center justify-center gap-2 flex-1 py-2.5 rounded-lg bg-black text-white font-bold text-sm
            border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)]
            hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.9)]
            active:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] transition-all duration-200"
        >
          <GithubIcon size={16} /> VIEW REPO →
        </motion.a>
        {project.demo && (
          <motion.a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              `inline-flex items-center justify-center gap-2 flex-1 py-2.5 rounded-lg text-white font-bold text-sm
              border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)]
              hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.9)]
              active:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] transition-all duration-200`,
              project.accent
            )}
          >
            <ExternalLink size={16} /> LIVE DEMO →
          </motion.a>
        )}
      </div>
    </motion.div>
  );
};

export const Projects = () => (
  <section id="projects" className="relative py-16 sm:py-20 px-4 sm:px-6 scroll-mt-20">
    <div className="max-w-7xl mx-auto relative z-10">
      <SectionHeader title="Projects" accent="from-purple-500 via-purple-300 to-purple-500" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </div>
  </section>
);
