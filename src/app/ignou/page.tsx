"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Flame,
  Sparkles,
  FileCheck2,
  ListChecks,
  BrainCircuit,
  Video,
  ArrowRight,
  Share2,
  Check,
  Zap,
  GraduationCap,
  Volume2,
  Compass,
  ShieldCheck,
  Clock,
  Printer,
  Smartphone,
  ClipboardCheck,
} from "lucide-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { promptAuthModal, promptPaywallModal } from "@/lib/client-api";

interface IgnouPaperItem {
  code: string;
  title: string;
  focus: string;
  programme: string;
}

const IGNOU_PROGRAMME_TABS = [
  "MCA_NEW",
  "BCA_NEW",
  "MBA (MMPC)",
  "BAG / B.Com / AECC",
  "MA / M.Com",
] as const;

type IgnouTab = (typeof IGNOU_PROGRAMME_TABS)[number];

const IGNOU_HOT_PAPERS: Record<IgnouTab, IgnouPaperItem[]> = {
  MCA_NEW: [
    {
      code: "MCS-201",
      title: "Programming in C and Python — Pointers, Recursion & Dynamic Programming",
      focus: "High-yield TEE coding & asymptotic numericals",
      programme: "IGNOU MCA_NEW",
    },
    {
      code: "MCS-202",
      title: "Computer Organisation — K-Maps, Pipelining, Cache Mapping & DMA",
      focus: "Guaranteed 10-mark circuit & memory numericals",
      programme: "IGNOU MCA_NEW",
    },
    {
      code: "MCS-203",
      title: "Operating Systems — CPU Scheduling, Banker's Deadlock & LRU Paging",
      focus: "Step-by-step Gantt charts & page-fault tables",
      programme: "IGNOU MCA_NEW",
    },
    {
      code: "MCS-208",
      title: "Data Structures & Algorithms — AVL Rotations, B-Trees, Dijkstra & MST",
      focus: "Exact step-by-step tree diagrams & traversals",
      programme: "IGNOU MCA_NEW",
    },
    {
      code: "MCS-211",
      title: "Design & Analysis of Algorithms — Master Theorem, Greedy, DP & NP-Completeness",
      focus: "0/1 Knapsack, Huffman, Strassen & P vs NP",
      programme: "IGNOU MCA_NEW",
    },
    {
      code: "MCS-212",
      title: "Discrete Mathematics — Propositional Logic, Recurrence Relations & Graph Theory",
      focus: "Truth tables, Pigeonhole, Euler/Hamiltonian proofs",
      programme: "IGNOU MCA_NEW",
    },
  ],
  BCA_NEW: [
    {
      code: "BCS-011",
      title: "Computer Basics & PC Software — Number Systems, Gates, OS & Networking",
      focus: "Binary/Hex conversions & architecture blocks",
      programme: "IGNOU BCA_NEW",
    },
    {
      code: "BCS-012",
      title: "Basic Mathematics — Matrices, Determinants, Calculus & Probability",
      focus: "Cayley-Hamilton, Cramer's rule & integration steps",
      programme: "IGNOU BCA_NEW",
    },
    {
      code: "BCS-031",
      title: "Programming in C++ — Classes, Inheritance, Polymorphism & File I/O",
      focus: "Full syntax programs & OOP viva concepts",
      programme: "IGNOU BCA_NEW",
    },
    {
      code: "BCS-040",
      title: "Statistical Techniques — Mean, Variance, Binomial/Poisson & Chi-Square Test",
      focus: "Worked hypothesis testing tables for full marks",
      programme: "IGNOU BCA_NEW",
    },
    {
      code: "BCS-041",
      title: "Fundamentals of Computer Networks — OSI, TCP/IP, Subnetting & Routing",
      focus: "CIDR subnetting numericals & protocol diagrams",
      programme: "IGNOU BCA_NEW",
    },
    {
      code: "BCS-042",
      title: "Introduction to Algorithm Design — Sorting, Recurrences & Graph Search",
      focus: "Merge/Quick sort trace & Big-O derivations",
      programme: "IGNOU BCA_NEW",
    },
  ],
  "MBA (MMPC)": [
    {
      code: "MMPC-001",
      title: "Management Functions & Organisational Processes — Planning, Decision Making & Structure",
      focus: "20-mark structured TEE answer frameworks",
      programme: "IGNOU MBA",
    },
    {
      code: "MMPC-004",
      title: "Accounting for Managers — Ratio Analysis, Cash Flow & Marginal Costing",
      focus: "Step-by-step balance sheet & break-even numericals",
      programme: "IGNOU MBA",
    },
    {
      code: "MMPC-005",
      title: "Quantitative Analysis for Managerial Applications — Z/t/Chi-Square & Regression",
      focus: "Probability, sampling & forecasting worked problems",
      programme: "IGNOU MBA",
    },
    {
      code: "MMPC-012",
      title: "Strategic Management — Porter's Five Forces, BCG Matrix & Corporate Strategy",
      focus: "Case study templates & high-scoring diagrams",
      programme: "IGNOU MBA",
    },
    {
      code: "MMPC-014",
      title: "Financial Management — NPV, IRR, WACC, Leverage & Working Capital",
      focus: "Complete capital budgeting & cost-of-capital math",
      programme: "IGNOU MBA",
    },
    {
      code: "MMPC-006",
      title: "Marketing Management — 4Ps, STP Segmentation, PLC & Consumer Behaviour",
      focus: "Real Indian brand examples for TEE long answers",
      programme: "IGNOU MBA",
    },
  ],
  "BAG / B.Com / AECC": [
    {
      code: "BEVAE-181",
      title: "Environmental Studies (AECC Compulsory) — Ecosystems, Biodiversity & Acts",
      focus: "MCQ-pattern exam — top 100 high-frequency topics",
      programme: "IGNOU Compulsory AECC",
    },
    {
      code: "BCOC-131",
      title: "Financial Accounting — Journal, Ledger, Depreciation, Consignment & Final Accounts",
      focus: "Step-by-step accounting tables & adjustments",
      programme: "IGNOU BCOMG",
    },
    {
      code: "BCOC-132",
      title: "Business Organisation & Management — Forms of Business, Leadership & Control",
      focus: "Clean bullet frameworks for 15–20 mark answers",
      programme: "IGNOU BCOMG",
    },
    {
      code: "BHIC-131",
      title: "History of India from Earliest Times up to c. 300 CE — Harappa, Vedic, Mauryan",
      focus: "Chronological notes, maps & historiography points",
      programme: "IGNOU BAG History",
    },
    {
      code: "BPSC-131",
      title: "Introduction to Political Theory — Liberty, Equality, Justice, Rights & Democracy",
      focus: "Thinkers, quotes & structured essay outlines",
      programme: "IGNOU BAG Political Science",
    },
    {
      code: "BEGC-131",
      title: "Individual and Society — Reading Comprehension, Grammar & Essay Composition",
      focus: "High-scoring writing structure & solved exercises",
      programme: "IGNOU BAG English",
    },
  ],
  "MA / M.Com": [
    {
      code: "MEG-01",
      title: "British Poetry — Chaucer, Donne, Milton, Romantic & Modernist Critical Analysis",
      focus: "Reference-to-context & critical appreciation essays",
      programme: "IGNOU MA English",
    },
    {
      code: "MHI-01",
      title: "Ancient & Medieval Societies — Bronze Age, Feudalism & Trade Networks",
      focus: "500-word analytical historiography answers",
      programme: "IGNOU MA History",
    },
    {
      code: "MPS-001",
      title: "Political Theory — Marxism, Liberalism, Feminism, Postmodernism & Rawls",
      focus: "Comparative theorist tables for 20-mark essays",
      programme: "IGNOU MA Political Science",
    },
    {
      code: "MCO-01",
      title: "Organisation Theory & Behaviour — Motivation, Culture, Stress & Change",
      focus: "Diagrams & case frameworks for M.Com TEE",
      programme: "IGNOU M.Com",
    },
    {
      code: "MCO-05",
      title: "Accounting for Managerial Decisions — Standard Costing, Variance & Budgeting",
      focus: "Step-by-step variance & marginal costing problems",
      programme: "IGNOU M.Com",
    },
    {
      code: "MPC-001",
      title: "Cognitive Psychology, Learning & Memory — Information Processing & Models",
      focus: "Experiments, psychologists & flow diagrams",
      programme: "IGNOU MA Psychology",
    },
  ],
};

export default function IgnouWarRoomPage() {
  const router = useRouter();
  const [courseCode, setCourseCode] = useState("");
  const [topicFocus, setTopicFocus] = useState("");
  const [language, setLanguage] = useState("en-IN");
  const [activeTab, setActiveTab] = useState<IgnouTab>("MCA_NEW");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [copied, setCopied] = useState(false);

  function launchIgnouSession(
    mode: "lesson" | "cheatsheet" | "solve",
    overrideCode?: string,
    overrideTitle?: string
  ) {
    const code = (overrideCode ?? courseCode).trim().toUpperCase();
    const extra = (overrideTitle ?? topicFocus).trim();
    const fullTopic = code
      ? extra
        ? `IGNOU TEE ${code}: ${extra}`
        : `IGNOU TEE ${code}: Complete 1-Night Revision, Most Expected Questions & Worked Examples`
      : extra || "IGNOU Term-End Exam High-Yield Revision";

    if (mode === "solve" && !code && !extra) {
      router.push(`/classroom?tab=upload&mode=solve&lang=${encodeURIComponent(language)}`);
      return;
    }

    const params = new URLSearchParams({
      topic: fullTopic,
      subject: code ? `IGNOU ${code}` : "IGNOU TEE",
      mode,
      lang: language,
      level: "Advanced",
      curriculum: "IGNOU Term-End Examination (TEE) — Full-Marks University Answer Format",
      autostart: "1",
    });
    router.push(`/classroom?${params.toString()}`);
  }

  function launchIgnouQuiz() {
    const code = courseCode.trim().toUpperCase();
    const extra = topicFocus.trim();
    const qTopic = code
      ? `IGNOU TEE ${code}${extra ? ` — ${extra}` : " Important Questions"}`
      : extra || "IGNOU BEVAE-181 Environmental Studies TEE";
    router.push(
      `/practice?tab=quizzes&topic=${encodeURIComponent(qTopic)}&lang=${encodeURIComponent(language)}&level=Advanced`
    );
  }

  function launchSurvivalKit() {
    const code = courseCode.trim().toUpperCase();
    const extra = topicFocus.trim();
    const label = code || extra || "IGNOU TEE";
    const dossierTopic = `IGNOU ${label} Complete Exam-Night Master Guess Paper PDF: All-Blocks Top 8 Long Answers (10-20 Marks) + Top 10 Short Notes/MCQs + Formula/Quote Memory Bank${extra && code ? ` (Focus: ${extra})` : ""}`;
    const params = new URLSearchParams({
      topic: dossierTopic,
      subject: code ? `IGNOU ${code}` : "IGNOU TEE",
      mode: "master_paper",
      lang: language,
      level: "Advanced",
      curriculum: "IGNOU Term-End Examination (TEE) — Printable Full-Marks Master Guess Paper Dossier",
      autostart: "1",
    });
    router.push(`/classroom?${params.toString()}`);
  }

  function launchYoutubeRevision() {
    const trimmed = youtubeUrl.trim();
    if (!trimmed) {
      router.push(`/classroom?tab=youtube&lang=${encodeURIComponent(language)}`);
      return;
    }
    router.push(
      `/classroom?tab=youtube&youtube=${encodeURIComponent(trimmed)}&lang=${encodeURIComponent(language)}`
    );
  }

  function shareIgnouWhatsApp() {
    const url = `${window.location.origin}/ignou`;
    const msg = `🔥 IGNOU Term-End Exam (TEE) going on? Type ANY IGNOU course code (MCS-201, BCS-012, MMPC-004, BEVAE-181, BCOC-131, MEG-01...) or upload your previous-year question paper PDF on AshuTeacher to get instant voice-explained solutions, cheat sheets & mock quizzes in English, Hindi, Odia & 95 languages (30 Free Credits, no card): ${url}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  async function copyIgnouLink() {
    await navigator.clipboard
      .writeText(`${window.location.origin}/ignou`)
      .catch(() => null);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-8 space-y-8">
      {/* Urgent IGNOU TEE Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-400/35 bg-gradient-to-br from-slate-900 via-[#1a1529] to-slate-950 p-6 sm:p-10 shadow-2xl">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl" />

        <div className="relative z-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-3.5 py-1 text-xs font-extrabold text-amber-200">
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              <span>IGNOU Term-End Exam (TEE) Live War Room • Free 30 Credits</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={shareIgnouWhatsApp}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-emerald-400 transition"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share in IGNOU Group</span>
              </button>
              <button
                type="button"
                onClick={copyIgnouLink}
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 transition"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <span>Copy Link</span>
                )}
              </button>
            </div>
          </div>

          <div className="max-w-3xl space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Crack Tomorrow&apos;s{" "}
              <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-cyan-300 bg-clip-text text-transparent">
                IGNOU Term-End Exam
              </span>{" "}
              in One Night.
            </h1>
            <p className="text-sm sm:text-base text-slate-300">
              Enter any IGNOU course code, upload a previous-year TEE question paper PDF/photo, or paste a 2-hour YouTube revision video — get a live voice-narrated blackboard crash lecture, full-marks step-by-step solutions, and cheat sheets in{" "}
              <strong className="text-white">English, हिन्दी, Hinglish, ଓଡ଼ିଆ &amp; 95 languages</strong>.
            </p>
          </div>

          {/* Instant IGNOU Course Code Command Center */}
          <div className="rounded-2xl border border-white/15 bg-slate-950/80 p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-3">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-1">
                  IGNOU Course Code
                </label>
                <input
                  type="text"
                  value={courseCode}
                  onChange={(e) => setCourseCode(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") launchIgnouSession("lesson");
                  }}
                  placeholder="e.g. MCS-201, BCS-012, MMPC-004"
                  className="w-full rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2.5 text-sm font-semibold text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Specific Unit / Block / Question (Optional)
                </label>
                <input
                  type="text"
                  value={topicFocus}
                  onChange={(e) => setTopicFocus(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") launchIgnouSession("lesson");
                  }}
                  placeholder="Leave blank for Full 1-Night Important Questions & Revision"
                  className="w-full rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Explanation &amp; Voice Language (95+)
                </label>
                <LanguageSelector
                  value={language}
                  onChange={setLanguage}
                  showBrowserFilter={false}
                  showScriptPicker={false}
                  selectClassName="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={() => launchIgnouSession("lesson")}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-3 text-xs sm:text-sm font-extrabold text-slate-950 shadow-lg hover:brightness-110 transition"
              >
                <Flame className="h-4 w-4" />
                <span>1-Night TEE Revision</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  router.push(
                    `/classroom?tab=upload&mode=solve&lang=${encodeURIComponent(language)}${
                      courseCode.trim()
                        ? `&topic=${encodeURIComponent(`IGNOU TEE ${courseCode.trim().toUpperCase()} Solved Paper`)}`
                        : ""
                    }`
                  )
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 text-xs sm:text-sm font-extrabold text-white shadow-lg hover:brightness-110 transition"
              >
                <FileCheck2 className="h-4 w-4" />
                <span>Upload Past Paper PDF</span>
              </button>

              <button
                type="button"
                onClick={() => launchIgnouSession("cheatsheet")}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-200 hover:bg-emerald-500/25 transition"
              >
                <ListChecks className="h-4 w-4" />
                <span>Formula Cheat Sheet</span>
              </button>

              <button
                type="button"
                onClick={launchIgnouQuiz}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/15 px-4 py-3 text-xs sm:text-sm font-bold text-violet-200 hover:bg-violet-500/25 transition"
              >
                <BrainCircuit className="h-4 w-4" />
                <span>TEE Mock Quiz</span>
              </button>
            </div>

            {/* Complete Printable Exam-Night Survival Kit + Instant ₹29 UPI Unlock */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-xl border border-amber-400/35 bg-gradient-to-r from-amber-500/10 via-slate-900/90 to-emerald-500/10 px-4 py-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 text-xs font-extrabold text-amber-200">
                  <Printer className="h-3.5 w-3.5 text-amber-300" />
                  <span>🔥 Complete Master Guess Paper PDF (All Blocks + Top 18 Repeated TEE Qs)</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Replaces ₹150 guess books — generates Top 8 Long Answers (10–20 Marks) + Top 10 Short Notes &amp; printable PDF (35 cr: unlock via <strong>₹29 UPI</strong> or share with 1 friend!).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={launchSurvivalKit}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-emerald-300 transition"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Master Guess Paper PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    router.push(
                      `/classroom?tab=upload&mode=evaluate&lang=${encodeURIComponent(language)}${
                        courseCode.trim()
                          ? `&topic=${encodeURIComponent(`IGNOU TEE ${courseCode.trim().toUpperCase()} Answer Sheet Evaluation`)}`
                          : ""
                      }`
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-500/20 border border-rose-400/50 px-3.5 py-2 text-xs font-extrabold text-rose-100 hover:bg-rose-500/30 transition"
                >
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  <span>Grade My Answer (/20)</span>
                </button>
                <button
                  type="button"
                  onClick={promptPaywallModal}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-400/15 px-3.5 py-2 text-xs font-extrabold text-amber-200 hover:bg-amber-400/25 transition"
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>₹29 UPI Pass</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top 30 High-Demand IGNOU TEE Papers (1-Click Launch) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-cyan-400" />
              1-Click IGNOU TEE Crash Lectures (Most Searched Papers)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Tap any course code to launch a live Voice Blackboard revision session in your selected language.
            </p>
          </div>
          <Link
            href="/academy"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 shrink-0"
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Browse All 200+ IGNOU Programmes →</span>
          </Link>
        </div>

        {/* Programme Tabs */}
        <div className="flex flex-wrap gap-2">
          {IGNOU_PROGRAMME_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                activeTab === tab
                  ? "bg-cyan-500 text-slate-950 shadow"
                  : "border border-white/10 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {IGNOU_HOT_PAPERS[activeTab].map((paper) => (
            <div
              key={paper.code}
              className="rounded-2xl border border-white/10 bg-slate-900/75 p-5 flex flex-col justify-between gap-4 hover:border-cyan-400/40 transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-amber-500/15 border border-amber-400/35 px-2.5 py-0.5 text-xs font-extrabold text-amber-300">
                    {paper.code}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {paper.programme}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white mt-2.5 leading-snug">
                  {paper.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{paper.focus}</p>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                <button
                  type="button"
                  onClick={() =>
                    launchIgnouSession("lesson", paper.code, paper.title)
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/35 px-3 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-500/30 transition"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Voice Crash Lecture</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    launchIgnouSession("cheatsheet", paper.code, paper.title)
                  }
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 transition"
                  title="Generate 1-page formula & definition cheat sheet"
                >
                  Cheat Sheet
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Two High-Conversion Exam-Night Tools: YouTube Marathon Converter + ₹49 UPI Pass */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl border border-rose-400/30 bg-gradient-to-br from-rose-500/10 via-slate-900 to-slate-950 p-6 space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-400/35 px-3 py-0.5 text-[11px] font-bold text-rose-200">
            <Video className="h-3.5 w-3.5" />
            <span>ZERO-WAIT YOUTUBE MARATHON CONVERTER</span>
          </div>
          <h2 className="text-xl font-extrabold text-white">
            Don&apos;t Have 3 Hours to Watch an IGNOU YouTube Revision Video?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Paste any IGNOU YouTube marathon or previous-year solved video link below. AshuTeacher extracts the full lecture transcript and converts it into a clean **Voice Blackboard summary, Cheat Sheet, MCQ Quiz, or 3D Flashcards** in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="url"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="Paste YouTube link (https://youtube.com/watch?v=... or youtu.be/...)"
              className="flex-1 rounded-xl border border-white/15 bg-slate-950 px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-rose-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={launchYoutubeRevision}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-500 px-5 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-rose-400 transition"
            >
              <span>Convert Video</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Exam Night Pass ₹29 Impulse UPI Conversion Card */}
        <div className="lg:col-span-5 rounded-3xl border border-amber-400/40 bg-gradient-to-br from-amber-500/15 via-slate-900 to-cyan-950/30 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-0.5 text-[10px] font-extrabold text-slate-950 uppercase">
              <Zap className="h-3 w-3 fill-current" />
              <span>Cheaper Than 1 Cup of Chai • Zero Subscriptions</span>
            </div>
            <h2 className="text-xl font-extrabold text-white">
              Start Free (30 Credits) • Quick UPI Pass ₹29 / ₹49
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Sign up in 10 seconds with <strong>30 Free Study Credits</strong> (no card required) — enough for 15 revision lectures or 7 solved TEE papers. Want the complete All-Blocks Master Guess Paper PDF tonight? Unlock <strong>+15 Credits for ₹29 UPI</strong> or <strong>+35 Credits for ₹49 UPI</strong> (never expires).
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Razorpay Verified UPI (GPay • PhonePe • Paytm)
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-amber-300" />
                2-sec auto-credit • Never expires
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Independent AI study tool built by the creator of <strong className="text-slate-200">NextGen Education</strong> (7,500+ IGNOU learners). Failed AI requests auto-refund credits instantly.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={promptAuthModal}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-3 text-xs font-extrabold text-slate-950 shadow hover:brightness-110 transition"
            >
              <Sparkles className="h-4 w-4" />
              <span>Claim 30 Free Credits</span>
            </button>
            <button
              type="button"
              onClick={promptPaywallModal}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-4 py-3 text-xs font-extrabold text-slate-950 shadow hover:bg-amber-300 transition"
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Pay ₹29 UPI Now</span>
            </button>
          </div>
        </div>
      </section>

      {/* SEO Deep-Dive Paper-Code Study Guides */}
      <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-white">
            Dedicated IGNOU Paper-Code Revision Guides &amp; Solved Notes (51 Live Hubs)
          </h2>
          <Link
            href="/explore"
            className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
          >
            View all 90+ Global &amp; Board Hubs →
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { slug: "ignou-bevae-181-environmental-studies-important-questions-mcq", label: "BEVAE-181 MCQs" },
            { slug: "ignou-begae-182-english-communication-skills-important-questions", label: "BEGAE-182 English Comm" },
            { slug: "ignou-bhdae-182-hindi-bhasha-sampreshan-important-questions", label: "BHDAE-182 Hindi AECC" },
            { slug: "ignou-begla-135-english-in-daily-life-important-questions-solved", label: "BEGLA-135 English" },
            { slug: "ignou-begla-136-english-at-the-workplace-important-questions", label: "BEGLA-136 Workplace" },
            { slug: "ignou-begc-131-individual-and-society-important-questions-notes", label: "BEGC-131 Society" },
            { slug: "ignou-begc-132-selections-from-indian-writing-important-questions", label: "BEGC-132 Indian Writing" },
            { slug: "ignou-bhic-131-history-of-india-ancient-important-questions-notes", label: "BHIC-131 Ancient History" },
            { slug: "ignou-bhic-132-history-of-india-300-1206-important-questions", label: "BHIC-132 300–1206 CE" },
            { slug: "ignou-bpsc-131-introduction-to-political-theory-important-questions", label: "BPSC-131 Pol Theory" },
            { slug: "ignou-bpsc-132-indian-government-politics-important-questions", label: "BPSC-132 Indian Govt" },
            { slug: "ignou-bsoc-131-introduction-to-sociology-important-questions-notes", label: "BSOC-131 Sociology" },
            { slug: "ignou-bsoc-102-sociology-of-india-important-questions-notes", label: "BSOC-102 Sociology India" },
            { slug: "ignou-bcoc-131-financial-accounting-solved-problems", label: "BCOC-131 Accounting" },
            { slug: "ignou-bcoc-132-business-organisation-management-important-questions", label: "BCOC-132 Business Org" },
            { slug: "ignou-bcoc-133-business-law-important-questions-notes", label: "BCOC-133 Business Law" },
            { slug: "ignou-bcs-011-computer-basics-pc-software-important-questions", label: "BCS-011 Computer Basics" },
            { slug: "ignou-bcs-012-basic-mathematics-solved-numericals", label: "BCS-012 Basic Maths" },
            { slug: "ignou-bcs-040-statistical-techniques-solved-numericals-notes", label: "BCS-040 Statistics" },
            { slug: "ignou-mcs-011-problem-solving-programming-c-solved-questions", label: "MCS-011 C Prog" },
            { slug: "ignou-mcs-012-computer-organisation-assembly-language-solved", label: "MCS-012 8086 & COA" },
            { slug: "ignou-mcs-201-programming-c-python-solved-questions", label: "MCS-201 C & Python" },
            { slug: "ignou-mcs-208-data-structures-algorithms-solved-questions", label: "MCS-208 Data Structures" },
            { slug: "ignou-mmpc-001-management-functions-organisational-processes-notes", label: "MMPC-001 MBA Mgmt" },
            { slug: "ignou-mmpc-002-human-resource-management-important-questions", label: "MMPC-002 MBA HRM" },
            { slug: "ignou-mmpc-003-business-environment-important-questions-notes", label: "MMPC-003 MBA Env" },
            { slug: "ignou-mmpc-004-accounting-for-managers-solved-numericals", label: "MMPC-004 MBA Accounting" },
            { slug: "ignou-mmpc-005-quantitative-analysis-managerial-applications-solved", label: "MMPC-005 MBA Quant" },
            { slug: "ignou-mmpc-014-financial-management-solved-numericals-notes", label: "MMPC-014 MBA Finance" },
            { slug: "ignou-mco-01-organisation-theory-behaviour-important-questions", label: "MCO-01 Org Behaviour" },
            { slug: "ignou-mco-05-accounting-managerial-decisions-solved-numericals", label: "MCO-05 M.Com Costing" },
            { slug: "ignou-meg-01-british-poetry-important-questions-notes", label: "MEG-01 British Poetry" },
            { slug: "ignou-meg-02-british-drama-important-questions-rtc-notes", label: "MEG-02 British Drama" },
            { slug: "ignou-meg-03-british-novel-important-questions-notes", label: "MEG-03 British Novel" },
            { slug: "ignou-meg-04-aspects-of-language-important-questions-notes", label: "MEG-04 Language" },
            { slug: "ignou-meg-05-literary-criticism-theory-important-questions-notes", label: "MEG-05 Literary Theory" },
            { slug: "ignou-mhi-01-ancient-medieval-societies-important-questions-notes", label: "MHI-01 MA History" },
            { slug: "ignou-mps-001-political-theory-important-questions-notes", label: "MPS-001 MA Pol Science" },
            { slug: "ignou-mso-001-sociological-theories-concepts-important-questions", label: "MSO-001 MA Sociology" },
            { slug: "ignou-mpc-001-cognitive-psychology-learning-memory-notes", label: "MPC-001 MA Psychology" },
            { slug: "ignou-mpc-006-statistics-in-psychology-solved-numericals", label: "MPC-006 Stats Psych" },
            { slug: "ignou-bes-121-childhood-growing-up-important-questions-notes", label: "BES-121 B.Ed" },
            { slug: "ignou-bes-122-contemporary-india-education-important-questions", label: "BES-122 B.Ed" },
            { slug: "ignou-bes-123-learning-and-teaching-important-questions-notes", label: "BES-123 B.Ed" },
            { slug: "ignou-bes-124-language-across-curriculum-important-questions", label: "BES-124 B.Ed" },
            { slug: "ignou-bes-125-understanding-disciplines-subjects-important-questions", label: "BES-125 B.Ed" },
            { slug: "ignou-bes-141-pedagogy-of-science-important-questions-notes", label: "BES-141 B.Ed Science" },
            { slug: "ignou-bes-144-pedagogy-of-english-important-questions-notes", label: "BES-144 B.Ed English" },
            { slug: "ignou-dece-01-child-care-important-questions-notes", label: "DECE-01 Child Care" },
            { slug: "ignou-dece-02-child-health-nutrition-important-questions-notes", label: "DECE-02 Nutrition" },
            { slug: "ignou-blie-229-ict-in-libraries-important-questions-notes", label: "BLIE-229 BLIS ICT" },
            { slug: "youtube-lecture-to-notes-quiz-flashcards-ai-free", label: "YouTube Lecture → Notes" },
          ].map((g) => (
            <Link
              key={g.slug}
              href={`/explore/${g.slug}`}
              className="rounded-lg border border-white/10 bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-cyan-300 hover:border-cyan-400/50 hover:text-white transition"
            >
              {g.label} →
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
