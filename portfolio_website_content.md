# Portfolio Website — Complete Content
### Veera Venkata Satyanarayana · veera-vsn.github.io (suggested)

Everything below is ready to paste, section by section, in the order the site should scroll.
Text in [brackets] needs your real number/detail before publishing.

---

## 1. HERO (top of page)

**Name:** Veera Venkata Satyanarayana

**Headline (pick one):**
- AI Engineer — RAG Systems, Agentic AI Security & Applied Machine Learning
- MSc AI Graduate Engineer — I build LLM systems that are evaluated, guarded and deployed

**One-line pitch:**
I build AI systems that survive contact with the real world — retrieval pipelines with measured hallucination rates, LLM agents with runtime security gates, and ML models validated on rare-event data. Currently completing an MSc in Artificial Intelligence in Dublin (Sept 2026).

**Hero links (buttons):**
- GitHub → https://github.com/veera-vsn
- LinkedIn → https://www.linkedin.com/in/veera-vsn/
- Email → nargananani2000@gmail.com
- [Download CV] → link the one-page PDF

**Location line:** Dublin, Ireland · Stamp 1G Graduate Visa from Sept 2026 (no sponsorship needed for graduate roles)

---

## 2. ABOUT

I'm an MSc Artificial Intelligence student at the National College of Ireland (graduating September 2026), focused on the unglamorous parts of AI that decide whether it actually works: evaluation, guardrails, data pipelines and deployment.

My dissertation, RA-CapBAC, tackles one of the hardest open problems in agentic AI — indirect prompt injection — with a runtime risk-scoring gate that cut successful attacks from 43.3% to 4.8% on the AgentDojo benchmark while keeping agents genuinely useful. Around it, I've built an evaluation-driven RAG platform (RAGSentry), an AI compliance copilot with human-in-the-loop review (EvidenceOS), and a flood early-warning model benchmarked on 30 years of sensor data.

Before the MSc, I spent two years at Wipro supporting Microsoft 365 for enterprise clients — which taught me the discipline that now shapes my engineering: reproduce the problem, find the root cause, document it, and explain it in plain language to people who don't care about the stack trace.

I care about responsible AI as an engineering practice, not a slide: every project here has an evaluation harness, a guardrail, or a human-in-the-loop checkpoint — usually all three.

---

## 3. SKILLS (grouped, mirror resume)

**Programming & Data**
Python · SQL · Git · Pandas · NumPy · data preparation · data pipelines

**Machine Learning**
scikit-learn · PyTorch · classification · time-series forecasting · rare-event / anomaly detection · model evaluation & error analysis

**Generative AI**
LLMs · RAG · prompt design & evaluation · guardrails · BGE-M3 embeddings · vector databases (pgvector, HNSW) · Anthropic & OpenAI APIs · Langfuse (LLM observability)

**Cloud & Deployment**
Docker · AWS (IAM) · FastAPI · PostgreSQL · Supabase · Next.js / TypeScript · Vercel

**Responsible AI**
Human-in-the-loop design · AI security (prompt-injection defence) · GDPR & EU data-residency controls · LLM evaluation (RAGAS, EM/F1)

---

## 4. PROJECTS (cards — Problem / What I built / Results / Stack / Link)

### 4.1 RA-CapBAC — Risk-Adaptive Security for Agentic AI  ⭐ flagship / MSc dissertation
**Repo:** https://github.com/veera-vsn/ra-capbac

**Problem.** LLM agents that call tools (send email, query databases, execute actions) can be hijacked by indirect prompt injection — malicious instructions hidden in the data they read. Naive defences block the attack by blocking the agent: security 100%, usefulness 0%.

**What I built.** A runtime risk-scoring gate that evaluates every tool call before execution, combining three signals into a weighted risk score (R = w₁·C + w₂·D + w₃·S): semantic similarity between the user's request and the agent's intended action (embedding cosine distance), data-provenance trust (where did the instruction come from?), and per-tool sensitivity (deleting a file ≠ reading one). High-risk calls are blocked or routed to a human; low-risk calls proceed — so the agent stays useful.

**Results.** Benchmarked on AgentDojo against 187 adversarial prompt-injection attacks and 19 benign tasks: successful attacks cut from 43.3% (ungated) to 4.8%, while preserving 63% of benign task completions versus 0% for a naive blocking baseline. Validated across 5 experimental conditions with formal statistical testing (McNemar's test, p = 0.00024), producing evidence-backed guidance on human-in-the-loop guardrail design.

**Stack.** Python · ReAct LLM agents · sentence-transformers · AgentDojo · statistical hypothesis testing

---

### 4.2 RAGSentry — Evaluation-Driven RAG Platform  (in active development)
**Repo:** https://github.com/veera-vsn/RAGSentry

**Problem.** Most RAG demos are vibes-based: retrieve something, generate something, hope it's right. Without evaluation you can't tell a retrieval failure from a generation failure — or prove the system improved.

**What I built.** An end-to-end RAG pipeline — ingest → chunk → embed → store → retrieve → generate → cite — benchmarked against RAGBench, a published academic dataset that separates retrieval errors from generation errors (not a self-curated corpus). Dense retrieval uses BGE-M3 embeddings in PostgreSQL/pgvector with HNSW approximate-nearest-neighbour indexing; generation sits behind an abstract interface so Anthropic and OpenAI models are swappable; and a grounding-enforced, citation-required prompt reduces hallucination.

**Engineering discipline.** Built for production from day one: Docker-Compose local dev, least-privilege AWS IAM, and a formal Architecture Decision Record plus a technical-challenges log for every non-trivial choice.

**Roadmap (documented, 10 phases).** Automated RAGAS / EM-F1 evaluation harness, Langfuse observability, and hallucination guardrails.

**Stack.** Python · PostgreSQL/pgvector · BGE-M3 · Anthropic & OpenAI APIs · Docker · AWS IAM

---

### 4.3 EvidenceOS — AI Compliance Copilot
**Repo:** https://github.com/veera-vsn/EvidenceOS

**Problem.** Compliance teams extract structured data from unstructured vendor contracts by hand — slow, error-prone, and un-auditable. Pure-LLM extraction is fast but can't be trusted with compliance decisions.

**What I built.** A production LLM extraction pipeline that parses vendor contracts (PDF/DOCX/XLSX, with OCR) and returns structured, confidence-scored fields via prompt-engineered GPT-4o-mini calls — with every call's tokens, cost and latency traced in Langfuse for prompt evaluation. Crucially, AI inference is separated from compliance decisions: a deterministic rule engine of 42 business rules independently validates every AI-extracted value, and human-in-the-loop review is enforced before anything is exported.

**Results & deployment.** Full stack deployed on AWS + Vercel: FastAPI backend, Next.js/TypeScript frontend, Supabase Postgres with Row-Level Security, 77 passing tests, and GDPR / EU data-residency controls.

**Stack.** Python · FastAPI · OpenAI GPT-4o-mini · Langfuse · Next.js/TypeScript · Supabase (Postgres) · AWS · Vercel

---

### 4.4 Flood Early-Warning Prediction — Comparative ML/DL Study
**Repo:** https://github.com/veera-vsn/urban_flood_prediction_ML_comparision

**Problem.** Flood events are rare (1 in 19 in this data), which breaks naive classifiers — a model that always says "no flood" is 95% accurate and completely useless. Early warning needs high recall hours before the event.

**What I built.** A 252,839-row time-series pipeline from 30 years of sensor data, engineering 32 features — every one audited for data leakage — to forecast flood events 6 hours ahead. Trained and benchmarked Random Forest, SVM and LSTM classifiers on the imbalanced rare-event dataset.

**Results.** The LSTM reached 0.942 ROC-AUC and 86.6% recall — tuned for the safety-critical trade-off where a missed flood costs far more than a false alarm. Evaluation was rigorous: threshold tuning, overfitting diagnostics, error analysis, ROC/PR curves and confusion matrices.

**Stack.** Python · scikit-learn · PyTorch · Pandas · NumPy

---

## 5. EXPERIENCE

### Wipro Limited — Technical Support Engineer / Project Engineer
**Apr 2023 – 2025 · Hyderabad, India · Microsoft 365 / enterprise IT**

- Diagnosed and resolved Microsoft 365 issues (Exchange Online, Teams, SharePoint, user & licence administration) for enterprise clients, handling [~N] tickets and escalations per week against SLA-driven targets.
- Translated technical root causes into clear, jargon-free guidance for non-technical business users — by phone, email and screen-share, across time zones and cultures.
- Authored troubleshooting documentation and knowledge-base articles for recurring issues, reducing repeat escalations and speeding resolution for the wider team.
- Collaborated with cross-functional and vendor teams on complex escalations.

**Why it matters for AI work (optional italic line under the entry):**
Two years of enterprise support built the habits I now apply to ML systems: reproduce, isolate root cause, document, and explain to non-technical stakeholders.

---

## 6. EDUCATION

### MSc Artificial Intelligence — National College of Ireland, Dublin
**Sept 2024 – Sept 2026 (expected)**
- **Dissertation:** RA-CapBAC — risk-adaptive capability-based access control for mitigating indirect prompt injection in ReAct LLM agents, evaluated on the AgentDojo benchmark.
- **Modules include:** Engineering & Evaluating AI Systems · Intelligent Agents & Process Automation (RPA + agentic AI) · Emerging AI Technologies & Sustainability.

### BTech, Electronics & Communication Engineering — Lovely Professional University, India
**2018 – 2022**

---

## 7. PUBLICATION

- **SSD Object Detection** — peer-reviewed computer-vision paper published in JETIR (Journal of Emerging Technologies and Innovative Research), [year — add]. [Add paper link if available.]

---

## 8. CONTACT (footer)

- **Email:** nargananani2000@gmail.com
- **Phone:** +353 89 958 7461 *(optional on a public site — see privacy note below)*
- **GitHub:** https://github.com/veera-vsn
- **LinkedIn:** https://www.linkedin.com/in/veera-vsn/
- **Location:** Dublin, Ireland — open to roles across Ireland (on-site, hybrid or remote)

**Footer line:** © 2026 Veera Venkata Satyanarayana · Built by hand — no template.

---

## 9. SEO / META (paste into <head>)

- **Title tag:** Veera Venkata Satyanarayana — AI Engineer | RAG, Agentic AI Security, ML
- **Meta description:** MSc AI engineer in Dublin building evaluated RAG pipelines, prompt-injection defences for LLM agents, and production ML systems. View projects: RA-CapBAC, RAGSentry, EvidenceOS.
- **Open Graph:** same title/description; og:url = your live URL.

---

## 10. NOTES BEFORE PUBLISHING

1. **Fill every [bracket]:** Wipro ticket volume, JETIR year/link.
2. **Privacy:** a portfolio is public — consider omitting your phone number and keeping email + LinkedIn as contact routes.
3. **Repos must match the site:** each project card links to its repo, so make sure all four are public with solid READMEs — ideally each README mirrors the Problem / What I built / Results structure above.
4. **Add the live URL** to your resume header and LinkedIn once deployed.
5. **Ordering rationale:** RA-CapBAC leads on the site (it's the differentiator and a strong story), even though the resume leads with the flood project (JD-keyword driven). Different audience, different lead.
