"use client";
import React from "react";
import { SectionHeader } from "@/components/ui/section-header";
import { BrutalCard } from "@/components/ui/brutal";
import { ShieldCheck, Wrench, Users } from "lucide-react";

export const About = () => (
  <section id="about" className="relative py-16 sm:py-20 px-4 sm:px-6 scroll-mt-20">
    <div className="max-w-6xl mx-auto relative z-10">
      <SectionHeader title="About Me" accent="from-rose-500 via-rose-300 to-rose-500" />

      <BrutalCard className="mb-6 rotate-[-0.5deg]">
        <p className="font-medium text-gray-800 leading-relaxed">
          I&apos;m an MSc Artificial Intelligence student at the National College of
          Ireland (graduating September 2026), focused on the unglamorous parts
          of AI that decide whether it actually works:{" "}
          <span className="font-bold text-black">
            evaluation, guardrails, data pipelines and deployment
          </span>
          .
        </p>
      </BrutalCard>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <BrutalCard delay={0.1} className="rotate-[0.5deg]">
          <div className="w-10 h-10 mb-3 bg-rose-500 rounded-md border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] flex items-center justify-center text-white">
            <ShieldCheck size={20} />
          </div>
          <h3 className="font-bold text-black mb-2">The Dissertation</h3>
          <p className="text-sm font-medium text-gray-700 leading-relaxed">
            RA-CapBAC tackles one of the hardest open problems in agentic AI —
            indirect prompt injection — with a runtime risk-scoring gate that
            cut successful attacks from 43.3% to 4.8% on the AgentDojo
            benchmark while keeping agents genuinely useful.
          </p>
        </BrutalCard>

        <BrutalCard delay={0.2} className="rotate-[-0.5deg]">
          <div className="w-10 h-10 mb-3 bg-blue-500 rounded-md border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] flex items-center justify-center text-white">
            <Wrench size={20} />
          </div>
          <h3 className="font-bold text-black mb-2">The Builds</h3>
          <p className="text-sm font-medium text-gray-700 leading-relaxed">
            An evaluation-driven RAG platform (RAGSentry), an AI compliance
            copilot with human-in-the-loop review (EvidenceOS), and a flood
            early-warning model benchmarked on 30 years of sensor data.
          </p>
        </BrutalCard>

        <BrutalCard delay={0.3} className="rotate-[0.5deg]">
          <div className="w-10 h-10 mb-3 bg-purple-500 rounded-md border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] flex items-center justify-center text-white">
            <Users size={20} />
          </div>
          <h3 className="font-bold text-black mb-2">The Foundation</h3>
          <p className="text-sm font-medium text-gray-700 leading-relaxed">
            Two years at Wipro building Zero-Trust access control and identity
            automation for 10,000+ enterprise users — the same risk-based
            gating principles my dissertation now applies to LLM agents.
          </p>
        </BrutalCard>
      </div>

      <BrutalCard delay={0.4} className="mt-6 bg-black text-white rotate-[-0.3deg]">
        <p className="font-bold leading-relaxed text-sm sm:text-base">
          I care about responsible AI as an engineering practice, not a slide:
          every project here has an evaluation harness, a guardrail, or a
          human-in-the-loop checkpoint — usually all three.
        </p>
      </BrutalCard>
    </div>
  </section>
);
