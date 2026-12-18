"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Flame,
  Globe,
  Clock,
  ArrowRight,
  Search,
  Sparkles,
  Zap,
  Play,
  X,
  Users,
  Volume2,
  Smartphone,
} from "lucide-react";
import {
  GLOBAL_UPCOMING_EXAMS,
  GlobalUpcomingExam,
  detectRegionFromTimeZone,
  getDaysUntilExam,
} from "@/lib/global-exam-radar";
import { getPackPriceForCurrency } from "@/lib/credit-packs";
import { promptPaywallModal } from "@/lib/client-api";
import { ExamReadinessDrill } from "./ExamReadinessDrill";

const REGION_TABS = [
  "All Upcoming",
  "🔥 Next 90 Days",
  "India Regional",
  "South Asia",
  "Africa",
  "Southeast Asia",
  "MENA",
  "Central Asia & Global",
] as const;

type RegionTab = (typeof REGION_TABS)[number];

export function GlobalExamRadarClient() {
  const [activeTab, setActiveTab] = useState<RegionTab>("All Upcoming");
  const [search, setSearch] = useState("");
  const [detectedRegion, setDetectedRegion] = useState<GlobalUpcomingExam["region"] | null>(null);
  const [drillExam, setDrillExam] = useState<GlobalUpcomingExam | null>(null);
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      const region = detectRegionFromTimeZone(tz);
      if (region) setDetectedRegion(region);
    } catch {
      // keep default
    }
  }, []);

  const enrichedExams = useMemo(() => {
    const refDate = nowMs !== null ? new Date(nowMs) : null;
    return GLOBAL_UPCOMING_EXAMS.map((exam) => ({
      ...exam,
      daysLeft: refDate ? getDaysUntilExam(exam.examDateIso, refDate) : null,
    })).sort((a, b) => {
      if (a.daysLeft === null || b.daysLeft === null) return 0;
      const aPast = a.daysLeft < -14 ? 1 : 0;
      const bPast = b.daysLeft < -14 ? 1 : 0;
      if (aPast !== bPast) return aPast - bPast;
      return a.daysLeft - b.daysLeft;
    });
  }, [nowMs]);

  const filteredExams = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enrichedExams.filter((e) => {
      if (
        activeTab === "🔥 Next 90 Days" &&
        e.daysLeft !== null &&
        (e.daysLeft < -7 || e.daysLeft > 105)
      ) {
        return false;
      }
      if (
        activeTab !== "All Upcoming" &&
        activeTab !== "🔥 Next 90 Days" &&
        e.region !== activeTab
      ) {
        return false;
      }
      if (!q) return true;
      return (
        e.examName.toLowerCase().includes(q) ||
        e.nativeTitle.toLowerCase().includes(q) ||
        e.country.toLowerCase().includes(q) ||
        e.languageLabel.toLowerCase().includes(q) ||
        e.highDemandTopics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [enrichedExams, activeTab, search]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-8 space-y-8">
      {/* Global Exam Radar Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-cyan-500/35 bg-gradient-to-br from-slate-900 via-[#101c35] to-slate-950 p-6 sm:p-10 shadow-2xl space-y-5">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-xs font-extrabold text-amber-200">
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              <span>LIVE 2027 GLOBAL EXAM RADAR • 100 LANGUAGES</span>
            </span>
            {detectedRegion && (
              <button
                type="button"
                onClick={() => setActiveTab(detectedRegion)}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25 transition"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Jump to Your Region: {detectedRegion} →</span>
              </button>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight max-w-4xl">
            Upcoming High-Stakes Exams Worldwide —{" "}
            <span className="bg-gradient-to-r from-amber-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              Taught in Your Native Language
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Don&apos;t struggle with English-only textbooks before a national board or entrance exam. Take a{" "}
            <strong className="text-white">zero-login 5-question readiness drill</strong>, launch a{" "}
            <strong className="text-white">live AI Voice Blackboard</strong> in Bengali, Odia, Marathi, Tamil, Nepali, Swahili, Amharic, Taglish, Pidgin, Arabic, Bahasa Indonesia, Sinhala, or Uzbek, or print your{" "}
            <strong className="text-amber-300">Complete Master Guess Paper PDF</strong>.
          </p>

          {/* Search + Region Filter */}
          <div className="flex flex-col md:flex-row gap-3 pt-2">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search exam, country or language (e.g., SSC, JAMB, LET, Odia, Swahili...)"
                className="w-full rounded-xl border border-white/15 bg-slate-950/90 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={promptPaywallModal}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-slate-950 shadow-lg hover:brightness-110 transition"
            >
              <Smartphone className="h-4 w-4" />
              <span>Quick Exam Pass (₹29 / $0.99)</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {REGION_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                  activeTab === tab
                    ? "bg-cyan-400 text-slate-950 shadow"
                    : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Rolling Exam Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredExams.map((exam) => {
          const isUrgent =
            exam.daysLeft !== null && exam.daysLeft >= 0 && exam.daysLeft <= 45;
          const isSoon =
            exam.daysLeft !== null && exam.daysLeft > 45 && exam.daysLeft <= 110;
          const quickPrice = getPackPriceForCurrency("night", exam.currencyCode);
          const classroomHref = `/classroom?topic=${encodeURIComponent(
            exam.highDemandTopics[0]
          )}&subject=${encodeURIComponent(exam.examName)}&lang=${encodeURIComponent(
            exam.languageCode
          )}&level=Advanced&autostart=1`;

          return (
            <article
              key={exam.id}
              className={`flex flex-col justify-between rounded-3xl border p-5 sm:p-6 transition ${
                isUrgent
                  ? "border-amber-400/50 bg-gradient-to-b from-amber-500/10 via-slate-900 to-slate-950 shadow-xl"
                  : "border-white/10 bg-slate-900/80 hover:border-cyan-400/40"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-slate-200">
                    <span>{exam.flag}</span>
                    <span>{exam.country}</span>
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                      isUrgent
                        ? "bg-rose-500 text-white"
                        : isSoon
                          ? "bg-amber-400 text-slate-950"
                          : "bg-cyan-500/20 text-cyan-200 border border-cyan-400/30"
                    }`}
                  >
                    <Clock className="h-3 w-3" />
                    {exam.daysLeft === null
                      ? exam.examWindowLabel
                      : exam.daysLeft > 0
                        ? `${exam.daysLeft}d left`
                        : exam.daysLeft >= -14
                          ? "EXAM LIVE NOW"
                          : "NEXT CYCLE"}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-extrabold text-white leading-snug">
                    {exam.examName}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-cyan-200/90 leading-relaxed">
                    {exam.nativeTitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-950/80 border border-white/10 px-2 py-1">
                    <Users className="h-3 w-3 text-emerald-400" />
                    {exam.studentVolume}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-950/80 border border-white/10 px-2 py-1">
                    <Volume2 className="h-3 w-3 text-cyan-400" />
                    {exam.languageLabel}
                  </span>
                  <span className="rounded-lg bg-amber-500/15 border border-amber-400/30 px-2 py-1 font-bold text-amber-200">
                    Pass: {quickPrice.display}
                  </span>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Most In-Demand Advanced Lessons ({exam.examWindowLabel})
                  </div>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {exam.highDemandTopics.map((topic) => (
                      <li key={topic} className="flex items-start gap-1.5">
                        <Sparkles className="h-3 w-3 text-cyan-400 shrink-0 mt-1" />
                        <span className="line-clamp-2">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 space-y-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setDrillExam(exam)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 py-2.5 px-3 text-xs font-extrabold text-slate-950 shadow hover:brightness-110 transition"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Take Free 5-Q Readiness Drill (No Login)</span>
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={`/explore/${exam.seoSlug}`}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-cyan-400/35 bg-cyan-500/15 py-2 px-2.5 text-[11px] font-bold text-cyan-200 hover:bg-cyan-500/25 transition"
                  >
                    <span>Study Hub</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                  <Link
                    href={classroomHref}
                    rel="nofollow"
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-amber-400/35 bg-amber-500/15 py-2 px-2.5 text-[11px] font-bold text-amber-200 hover:bg-amber-500/25 transition"
                  >
                    <Zap className="h-3 w-3 fill-current" />
                    <span>Voice Lesson</span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Interactive Zero-Login Readiness Drill Modal */}
      {drillExam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setDrillExam(null)}
              aria-label="Close drill"
              className="absolute right-4 top-4 z-10 rounded-lg bg-slate-900/90 p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <ExamReadinessDrill exam={drillExam} />
          </div>
        </div>
      )}
    </div>
  );
}
