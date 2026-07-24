"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, FileDown, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { BrutalButton } from "@/components/ui/brutal";

export const Hero = () => (
  <section id="top" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6">
    <div className="max-w-5xl mx-auto text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-block mb-6"
      >
        <span
          className="inline-block px-4 py-1.5 bg-rose-500 text-white font-bold text-xs sm:text-sm rounded-md
            border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,0.9)] rotate-[-1deg]"
        >
          AI ENGINEER — RAG · AGENTIC AI SECURITY · APPLIED ML
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-4xl sm:text-6xl lg:text-7xl font-bold text-black leading-tight mb-6"
      >
        Veera{" "}
        <span className="relative inline-block">
          Nargana
          <motion.span
            className="absolute -bottom-1 left-0 h-3 w-full bg-blue-500/60 -z-10 rounded"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            style={{ originX: 0 }}
          />
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-3xl mx-auto text-base sm:text-lg font-medium text-gray-800 mb-8 bg-white/70 rounded-xl border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)]"
      >
        I build AI systems that survive contact with the real world — retrieval
        pipelines with measured hallucination rates, LLM agents with runtime
        security gates, and ML models validated on rare-event data. Currently
        completing an MSc in Artificial Intelligence in Dublin (Sept 2026).
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8"
      >
        <BrutalButton href="https://github.com/veera-vsn" className="bg-black">
          <GithubIcon size={18} /> GitHub
        </BrutalButton>
        <BrutalButton href="https://www.linkedin.com/in/veera-vsn/" className="bg-blue-600">
          <LinkedinIcon size={18} /> LinkedIn
        </BrutalButton>
        <BrutalButton href="mailto:nargananani2000@gmail.com" external={false} className="bg-rose-500">
          <Mail size={18} /> Email
        </BrutalButton>
        <BrutalButton href="/cv.pdf" className="bg-purple-600">
          <FileDown size={18} /> Download CV
        </BrutalButton>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 bg-white px-4 py-2 rounded-md border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,0.9)] rotate-[0.5deg]"
      >
        <MapPin size={16} className="text-rose-500" />
        Dublin, Ireland · Stamp 1G Graduate Visa from Sept 2026 — no sponsorship
        needed for graduate roles
      </motion.p>
    </div>
  </section>
);
