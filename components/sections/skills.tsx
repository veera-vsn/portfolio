"use client";
import React from "react";
import { SectionHeader } from "@/components/ui/section-header";
import { BrutalCard, BrutalChip } from "@/components/ui/brutal";
import { Code2, Brain, Sparkles, Cloud, Scale } from "lucide-react";

const SKILL_GROUPS = [
  {
    title: "Programming & Data",
    icon: Code2,
    accent: "bg-rose-500",
    skills: ["Python", "SQL", "Git", "Pandas", "NumPy", "Data preparation", "Data pipelines"],
  },
  {
    title: "Machine Learning",
    icon: Brain,
    accent: "bg-blue-500",
    skills: [
      "scikit-learn",
      "PyTorch",
      "Classification",
      "Time-series forecasting",
      "Rare-event / anomaly detection",
      "Model evaluation & error analysis",
    ],
  },
  {
    title: "Generative AI",
    icon: Sparkles,
    accent: "bg-purple-500",
    skills: [
      "LLMs",
      "RAG",
      "Prompt design & evaluation",
      "Guardrails",
      "BGE-M3 embeddings",
      "pgvector / HNSW",
      "Anthropic & OpenAI APIs",
      "Langfuse",
    ],
  },
  {
    title: "Cloud & Deployment",
    icon: Cloud,
    accent: "bg-green-600",
    skills: [
      "Docker",
      "AWS (IAM)",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "Next.js / TypeScript",
      "Vercel",
      "PowerShell automation",
      "Entra ID / Conditional Access",
    ],
  },
  {
    title: "Responsible AI",
    icon: Scale,
    accent: "bg-amber-500",
    skills: [
      "Human-in-the-loop design",
      "Prompt-injection defence",
      "GDPR & EU data residency",
      "LLM evaluation (RAGAS, EM/F1)",
    ],
  },
];

export const Skills = () => (
  <section id="skills" className="relative py-16 sm:py-20 px-4 sm:px-6 scroll-mt-20">
    <div className="max-w-7xl mx-auto relative z-10">
      <SectionHeader title="Skills" accent="from-blue-500 via-blue-300 to-blue-500" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILL_GROUPS.map((group, i) => (
          <BrutalCard
            key={group.title}
            delay={i * 0.1}
            className={i % 2 === 0 ? "rotate-[0.4deg]" : "rotate-[-0.4deg]"}
          >
            <div className="flex items-center gap-3 mb-4">
              <span
                className={`w-9 h-9 ${group.accent} rounded-md border-2 border-black
                  shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] flex items-center justify-center text-white`}
              >
                <group.icon size={18} />
              </span>
              <h3 className="font-bold text-black">{group.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <BrutalChip key={skill}>{skill}</BrutalChip>
              ))}
            </div>
          </BrutalCard>
        ))}
      </div>
    </div>
  </section>
);
