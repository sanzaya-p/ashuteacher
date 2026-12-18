"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  Trophy,
  Share2,
  Zap,
  Smartphone,
  RotateCcw,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";
import type { GlobalUpcomingExam } from "@/lib/global-exam-radar";
import { getPackPriceForCurrency } from "@/lib/credit-packs";
import { promptPaywallModal } from "@/lib/client-api";

export function ExamReadinessDrill({
  exam,
  compact = false,
}: {
  exam: GlobalUpcomingExam;
  compact?: boolean;
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [copied, setCopied] = useState(false);

  const questions = exam.diagnosticQuestions;
  const total = questions.length;
  const activeQ = questions[currentIdx];
  const quickPrice = getPackPriceForCurrency("night", exam.currencyCode);

  function handleSelect(optIdx: number) {
    if (selectedIdx !== null) return;
    setSelectedIdx(optIdx);
    if (optIdx === activeQ.correctIndex) {
      setScore((s) => s + 1);
    }
  }

  function handleNext() {
    if (currentIdx + 1 < total) {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
    } else {
      setFinished(true);
    }
  }

  function handleRestart() {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setFinished(false);
  }

  const pct = Math.round((score / total) * 100);
  const band =
    pct >= 80
      ? { label: "Distinction Track 🏆", color: "text-emerald-300", border: "border-emerald-400/40 bg-emerald-500/15" }
      : pct >= 60
        ? { label: "Pass Track — Boost Weak Topics ⚡", color: "text-amber-300", border: "border-amber-400/40 bg-amber-500/15" }
        : { label: "Needs 1-Night Rescue Pack 🔥", color: "text-rose-300", border: "border-rose-400/40 bg-rose-500/15" };

  const fallbackOrigin = (
    process.env.NEXT_PUBLIC_APP_URL?.trim() || "https://ashuteacher.vercel.app"
  ).replace(/\/+$/, "");
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/explore/${exam.seoSlug}`
      : `${fallbackOrigin}/explore/${exam.seoSlug}`;

  const shareText = `🔥 ${exam.shareHook}: ${score}/${total} (${pct}% — ${band.label})! Can you beat my score before ${exam.examWindowLabel}? Free zero-login drill + AI Voice Blackboard in ${exam.languageLabel}: ${shareUrl}`;

  const masterPaperHref = `/classroom?mode=master_paper&topic=${encodeURIComponent(
    `${exam.examName} Complete All-Blocks Exam-Night Master Guess Paper & Solved Questions`
  )}&subject=${encodeURIComponent(exam.examName)}&lang=${encodeURIComponent(
    exam.languageCode
  )}&level=Advanced&autostart=1`;

  async function handleCopy() {
    await navigator.clipboard.writeText(shareText).catch(() => null);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  return (
    <div
      className={`rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-slate-900 via-[#0e192e] to-slate-950 ${
        compact ? "p-5" : "p-6 sm:p-7"
      } shadow-2xl space-y-4`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 px-2.5 py-0.5 text-[10px] font-extrabold text-cyan-300 uppercase">
            <Sparkles className="h-3 w-3" />
            <span>Zero-Login Exam Readiness Check • Free</span>
          </div>
          <h3 className="mt-1 text-base sm:text-lg font-extrabold text-white">
            {exam.flag} {exam.examName} — 5-Question Speed Drill
          </h3>
        </div>
        {!finished && (
          <span className="rounded-xl bg-white/5 border border-white/10 px-3 py-1 text-xs font-bold text-slate-300">
            Q {currentIdx + 1} / {total} • Score: {score}
          </span>
        )}
      </div>

      {!finished ? (
        <div className="space-y-3.5">
          {/* Progress bar */}
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${((currentIdx + (selectedIdx !== null ? 1 : 0)) / total) * 100}%` }}
            />
          </div>

          <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
            {activeQ.q}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {activeQ.options.map((opt, idx) => {
              const isSelected = selectedIdx === idx;
              const isCorrect = idx === activeQ.correctIndex;
              let style =
                "border-white/10 bg-slate-950/70 text-slate-200 hover:border-cyan-400/50 hover:bg-slate-900";
              if (selectedIdx !== null) {
                if (isCorrect) {
                  style = "border-emerald-400 bg-emerald-500/20 text-emerald-100";
                } else if (isSelected && !isCorrect) {
                  style = "border-rose-400 bg-rose-500/20 text-rose-100";
                } else {
                  style = "border-white/5 bg-slate-950/40 text-slate-500";
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={selectedIdx !== null}
                  onClick={() => handleSelect(idx)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition ${style}`}
                >
                  <span>
                    <span className="mr-2 font-mono text-[11px] opacity-70">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </span>
                  {selectedIdx !== null && isCorrect && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  )}
                  {selectedIdx !== null && isSelected && !isCorrect && (
                    <XCircle className="h-4 w-4 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedIdx !== null && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-3">
              <p className="text-xs text-cyan-100 leading-relaxed">
                <strong className="text-white">Explanation:</strong> {activeQ.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="shrink-0 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-cyan-300 transition"
              >
                {currentIdx + 1 < total ? "Next Question →" : "See My Readiness Band →"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className={`rounded-2xl border p-4 sm:p-5 ${band.border} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white">
                <Trophy className="h-4 w-4 text-amber-400" />
                <span>Predicted Readiness Scorecard</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {score} / {total} ({pct}%) — <span className={band.color}>{band.label}</span>
              </div>
              <p className="text-xs text-slate-200">
                Challenge your classmates before <strong>{exam.examWindowLabel}</strong> or unlock the complete solved Master Guess Paper PDF in <strong>{exam.languageLabel}</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={handleRestart}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Retry</span>
            </button>
          </div>

          {/* Viral Challenge Share Bar (WhatsApp + Facebook + Telegram + Copy) */}
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-emerald-400 transition"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Challenge on WhatsApp</span>
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-blue-500 transition"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Share in Facebook Group</span>
            </a>
            <a
              href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-sky-400 transition"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Share on Telegram</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copied!" : "Copy Score"}</span>
            </button>
          </div>

          {/* Direct Revenue Upsell */}
          <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-3">
            <Link
              href={masterPaperHref}
              rel="nofollow"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow hover:brightness-110 transition"
            >
              <Zap className="h-3.5 w-3.5 fill-current" />
              <span>Generate Complete Master Guess Paper PDF</span>
            </Link>
            <button
              type="button"
              onClick={promptPaywallModal}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/45 bg-amber-500/15 px-4 py-2.5 text-xs font-extrabold text-amber-200 hover:bg-amber-500/25 transition"
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Unlock Quick Pass ({quickPrice.display})</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
