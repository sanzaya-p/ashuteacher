"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Handshake,
  Copy,
  Check,
  Share2,
  Coins,
  Users,
  MousePointerClick,
  TrendingUp,
  Globe,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { promptAuthModal } from "@/lib/client-api";
import { GLOBAL_UPCOMING_EXAMS } from "@/lib/global-exam-radar";

interface PartnerResponse {
  authenticated: boolean;
  userId?: string;
  userName?: string;
  commissionRatePercent: number;
  stats?: {
    clicksCount: number;
    signupsCount: number;
    paidOrdersCount: number;
    bonusCreditsEarned: number;
    grossInr: number;
    grossUsd: number;
    commissionInr: number;
    commissionUsd: number;
  };
}

export default function PartnersPortalPage() {
  const [data, setData] = useState<PartnerResponse | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedOrigin, setSelectedOrigin] = useState(
    "https://ashuteacher.vercel.app"
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      setSelectedOrigin(window.location.origin);
    }
    fetch("/api/partners")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setData(d);
      })
      .catch(() => null);
  }, []);

  const refQuery = data?.userId ? `?ref=${encodeURIComponent(data.userId)}` : "";
  const primaryPartnerLink = `${selectedOrigin}/exams${refQuery}`;

  async function copyText(id: string, text: string) {
    await navigator.clipboard.writeText(text).catch(() => null);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-8 space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-emerald-400/35 bg-gradient-to-br from-slate-900 via-[#0e2028] to-slate-950 p-6 sm:p-10 shadow-2xl space-y-5">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-1 text-xs font-extrabold text-emerald-200">
            <Handshake className="h-3.5 w-3.5 text-emerald-400" />
            <span>GLOBAL CREATOR &amp; CAMPUS AMBASSADOR PROGRAM • ₹0 / $0 TO JOIN</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Earn{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
              30% Lifetime Cash Commission
            </span>{" "}
            Helping Students Pass 2027 Exams in 100 Languages
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Run a YouTube study channel, Instagram Reels studygram, Facebook exam group, Telegram study channel, or coaching class in{" "}
            <strong className="text-white">
              India, Bangladesh, Nigeria, Philippines, Nepal, Indonesia, Morocco, MENA, or East Africa
            </strong>
            ? Share your tracked zero-login <strong>Exam Readiness Drills</strong> — every student gets{" "}
            <strong className="text-emerald-300">30 Free Credits + 10 Bonus Credits</strong>, and you earn{" "}
            <strong className="text-amber-300">30% cash payout</strong> on every paid exam pack they ever buy!
          </p>

          {!data?.authenticated ? (
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={promptAuthModal}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3 text-sm font-extrabold text-slate-950 shadow-lg hover:brightness-110 transition"
              >
                <Sparkles className="h-4 w-4" />
                <span>Get My Instant 30% Partner Link (Free)</span>
              </button>
              <Link
                href="/exams"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-slate-200 hover:bg-white/10 transition"
              >
                <Globe className="h-4 w-4 text-cyan-400" />
                <span>Browse 2027 Exam Radar</span>
              </Link>
            </div>
          ) : (
            <div className="rounded-2xl border border-emerald-400/35 bg-slate-950/85 p-4 space-y-2.5">
              <div className="text-xs font-bold text-emerald-300">
                ✅ Your Live Tracked Partner Link ({data.userName}) — 30% Commission Active:
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  readOnly
                  value={primaryPartnerLink}
                  className="flex-1 rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2.5 font-mono text-xs text-cyan-200 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => copyText("main", primaryPartnerLink)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-emerald-300 transition shrink-0"
                >
                  {copiedId === "main" ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Copied Link!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Partner Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Live Partner Stats (for Signed-In Creators) */}
      {data?.authenticated && data.stats && (
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <MousePointerClick className="h-3.5 w-3.5 text-cyan-400" />
              <span>Tracked Clicks</span>
            </div>
            <div className="text-2xl font-extrabold text-white">
              {data.stats.clicksCount}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Users className="h-3.5 w-3.5 text-emerald-400" />
              <span>Referred Students</span>
            </div>
            <div className="text-2xl font-extrabold text-white">
              {data.stats.signupsCount}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <TrendingUp className="h-3.5 w-3.5 text-amber-400" />
              <span>Verified Paid Packs</span>
            </div>
            <div className="text-2xl font-extrabold text-white">
              {data.stats.paidOrdersCount}
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-emerald-200">
              <Coins className="h-3.5 w-3.5 text-emerald-400" />
              <span>Your 30% Earnings</span>
            </div>
            <div className="text-2xl font-extrabold text-emerald-300">
              ₹{data.stats.commissionInr}
              {data.stats.commissionUsd > 0 && (
                <span className="text-sm font-bold text-cyan-200 ml-2">
                  + ${data.stats.commissionUsd}
                </span>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Ready-to-Share Localized Exam Drill Links (Auto-Tagged with Creator's ?ref=) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-extrabold text-white">
            Ready-to-Post Viral Exam Readiness Drills (Auto-Tagged With Your Link)
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Don&apos;t pitch an app — drop a free 5-question readiness quiz for an exam happening soon. Students play free, share their scores, and every upgrade credits your 30% commission automatically.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GLOBAL_UPCOMING_EXAMS.slice(0, 10).map((exam) => {
            const taggedUrl = `${selectedOrigin}/explore/${exam.seoSlug}${refQuery}`;
            const readyPost = `🔥 ${exam.flag} Preparing for ${exam.examName} (${exam.examWindowLabel})? Test yourself with this free 5-question Readiness Drill (no login needed!) + get an AI Voice Blackboard & Master Guess Paper PDF in ${exam.languageLabel} (30 Free Credits + 10 Bonus Credits via my link): ${taggedUrl}`;
            return (
              <div
                key={exam.id}
                className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-white">
                      {exam.flag} {exam.examName}
                    </span>
                    <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
                      {exam.studentVolume}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">{exam.nativeTitle}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(exam.id, readyPost)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 px-3 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-500/30 transition"
                  >
                    {copiedId === exam.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied Post!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Ready Post</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(readyPost)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-emerald-400 transition"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <Link
                    href={`/explore/${exam.seoSlug}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white"
                  >
                    <span>Preview</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Payout & Terms */}
      <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Transparent Monthly Payouts (UPI • Bank Transfer • PayPal / Wise)</span>
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
            Zero minimum followers required. Payouts are settled on the 5th of every month once your verified 30% commission crosses ₹500 (India UPI) or $10 USD (Global). Need a custom co-branded exam drill for your channel or coaching institute? Email{" "}
            <strong className="text-cyan-300">sanzaya.patel@gmail.com</strong> with your channel link.
          </p>
        </div>
        <Link
          href="/exams"
          className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300 transition"
        >
          <span>Open 2027 Exam Radar</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </div>
  );
}
