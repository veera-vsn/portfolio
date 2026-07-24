"use client";
import React from "react";
import { SectionHeader } from "@/components/ui/section-header";
import { BrutalCard, BrutalChip } from "@/components/ui/brutal";
import { Briefcase, GraduationCap, BookOpen, Bot } from "lucide-react";

const Check = ({ accent }: { accent: string }) => (
  <span
    className={`shrink-0 mt-0.5 w-4 h-4 ${accent} rounded-sm border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,0.9)] flex items-center justify-center text-white text-[10px] font-bold`}
  >
    ✓
  </span>
);

export const Experience = () => (
  <section id="experience" className="relative py-16 sm:py-20 px-4 sm:px-6 scroll-mt-20">
    <div className="max-w-6xl mx-auto relative z-10">
      <SectionHeader title="Experience & Education" accent="from-green-600 via-green-300 to-green-600" />

      {/* Independent AI Engineering */}
      <BrutalCard className="mb-6 rotate-[0.3deg]">
        <div className="flex items-start gap-4 mb-4">
          <span className="w-10 h-10 shrink-0 bg-rose-500 rounded-md border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] flex items-center justify-center text-white">
            <Bot size={20} />
          </span>
          <div>
            <h3 className="font-bold text-black text-lg">
              Independent AI Engineer — Applied AI Projects
            </h3>
            <p className="text-sm font-bold text-gray-600">
              2025 – present · Dublin, Ireland · alongside MSc AI
            </p>
          </div>
        </div>
        <ul className="space-y-2 text-sm font-medium text-gray-700 leading-relaxed list-none">
          {[
            "Designed and built an end-to-end RAG platform (RAGSentry): ingest → chunk → embed → store → retrieve → generate → cite, with BGE-M3 dense retrieval on PostgreSQL/pgvector (HNSW) and swappable Anthropic/OpenAI generation — benchmarked against the published RAGBench dataset.",
            "Shipped a production AI compliance system (EvidenceOS) to AWS + Vercel: FastAPI backend, Next.js frontend, Supabase Postgres with Row-Level Security, 77 passing tests, full LLM observability (tokens, cost, latency) in Langfuse, and GDPR / EU data-residency controls.",
            "Ran adversarial security evaluation of LLM agents for my dissertation (RA-CapBAC): 187 prompt-injection attacks on the AgentDojo benchmark, cutting attack success from 43.3% to 4.8% with formal statistical validation.",
            "Practised production discipline throughout: Docker-Compose dev environments, least-privilege AWS IAM, Architecture Decision Records, and documented technical-challenge logs.",
          ].map((item) => (
            <li key={item} className="flex gap-2">
              <Check accent="bg-rose-500" />
              {item}
            </li>
          ))}
        </ul>
      </BrutalCard>

      {/* Wipro */}
      <BrutalCard delay={0.1} className="mb-6 rotate-[-0.3deg]">
        <div className="flex items-start gap-4 mb-4">
          <span className="w-10 h-10 shrink-0 bg-green-600 rounded-md border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] flex items-center justify-center text-white">
            <Briefcase size={20} />
          </span>
          <div>
            <h3 className="font-bold text-black text-lg">
              Wipro Limited — Project Engineer
            </h3>
            <p className="text-sm font-bold text-gray-600">
              Apr 2023 – 2025 · Hyderabad, India · Enterprise identity, security & automation (Microsoft 365 / Entra ID)
            </p>
          </div>
        </div>
        <ul className="space-y-2 text-sm font-medium text-gray-700 leading-relaxed list-none">
          {[
            "Built and maintained Conditional Access policies leveraging user risk, device compliance, location and sign-in behaviour to enforce Zero-Trust access models across enterprise and SaaS applications — with SSO and MFA rollout for 10,000+ users.",
            "Automated mailbox provisioning, de-provisioning, reporting and licence assignment with PowerShell, reducing manual effort by ~40%; systematised Joiner-Mover-Leaver identity lifecycle workflows via Entra ID integrations.",
            "Administered Exchange Online at enterprise scale — mail flow and transport rules, connectors, hybrid on-premises mail flow, retention and compliance policies — diagnosing delivery issues with Message Trace and PowerShell.",
            "Integrated third-party applications via SAML/OIDC and connected ServiceNow to Entra ID through app registrations, cutting authentication-related support tickets by ~25%.",
            "Supported identity incident response and security escalations with SOC and application teams; authored operational documentation and mentored new team members.",
          ].map((item) => (
            <li key={item} className="flex gap-2">
              <Check accent="bg-green-600" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm italic font-medium text-gray-600 border-l-4 border-black pl-3">
          The Zero-Trust access-control work here is the direct ancestor of my
          dissertation: RA-CapBAC applies the same principles — least privilege,
          risk-scored, context-aware gating — to LLM agents instead of users.
        </p>
      </BrutalCard>

      {/* Education */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        <BrutalCard delay={0.2} className="rotate-[0.4deg]">
          <div className="flex items-start gap-3 mb-3">
            <span className="w-10 h-10 shrink-0 bg-blue-500 rounded-md border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] flex items-center justify-center text-white">
              <GraduationCap size={20} />
            </span>
            <div>
              <h3 className="font-bold text-black">MSc Artificial Intelligence</h3>
              <p className="text-sm font-bold text-gray-600">
                National College of Ireland, Dublin · Sept 2025 – Sept 2026 (expected)
              </p>
            </div>
          </div>
          <p className="text-sm font-medium text-gray-700 leading-relaxed mb-3">
            <span className="font-bold text-black">Dissertation:</span> RA-CapBAC
            — risk-adaptive capability-based access control for mitigating
            indirect prompt injection in ReAct LLM agents, evaluated on the
            AgentDojo benchmark.
          </p>
          <div className="flex flex-wrap gap-2">
            <BrutalChip>Engineering & Evaluating AI Systems</BrutalChip>
            <BrutalChip>Intelligent Agents & Process Automation</BrutalChip>
            <BrutalChip>Emerging AI Technologies & Sustainability</BrutalChip>
          </div>
        </BrutalCard>

        <BrutalCard delay={0.3} className="rotate-[-0.4deg]">
          <div className="flex items-start gap-3 mb-3">
            <span className="w-10 h-10 shrink-0 bg-purple-500 rounded-md border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] flex items-center justify-center text-white">
              <GraduationCap size={20} />
            </span>
            <div>
              <h3 className="font-bold text-black">
                BTech, Electronics & Communication Engineering
              </h3>
              <p className="text-sm font-bold text-gray-600">
                Lovely Professional University, India · 2018 – 2022
              </p>
            </div>
          </div>
        </BrutalCard>
      </div>

      {/* Publication */}
      <BrutalCard delay={0.4} className="rotate-[0.3deg]">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 shrink-0 bg-amber-500 rounded-md border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)] flex items-center justify-center text-white">
            <BookOpen size={20} />
          </span>
          <div>
            <h3 className="font-bold text-black">Publication</h3>
            <p className="text-sm font-medium text-gray-700 leading-relaxed">
              <span className="font-bold">SSD Object Detection</span> —
              peer-reviewed computer-vision paper published in JETIR (Journal of
              Emerging Technologies and Innovative Research).
            </p>
          </div>
        </div>
      </BrutalCard>
    </div>
  </section>
);
