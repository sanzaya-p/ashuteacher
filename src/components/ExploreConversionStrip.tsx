"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileDown,
  Smartphone,
  ShieldCheck,
  Share2,
  Sparkles,
  Zap,
} from "lucide-react";
import { promptAuthModal, promptPaywallModal } from "@/lib/client-api";
import {
  detectDefaultCurrencyCode,
  getPackPriceForCurrency,
} from "@/lib/credit-packs";

export function ExploreConversionStrip({
  subjectLabel,
  defaultLanguage,
  defaultLevel,
  slug,
  preferredCurrency,
}: {
  subjectLabel: string;
  defaultLanguage: string;
  defaultLevel: string;
  slug: string;
  preferredCurrency?: string;
}) {
  const [currencyCode, setCurrencyCode] = useState<string>(
    preferredCurrency || "INR"
  );

  useEffect(() => {
    if (preferredCurrency) {
      setCurrencyCode(preferredCurrency);
      return;
    }
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      setCurrencyCode(detectDefaultCurrencyCode(tz));
    } catch {
      // keep INR fallback
    }
  }, [preferredCurrency]);

  const quickPrice = getPackPriceForCurrency("night", currencyCode);
  const weekPrice = getPackPriceForCurrency("starter", currencyCode);
  const isIndia = currencyCode === "INR";

  const masterPaperHref = `/classroom?mode=master_paper&topic=${encodeURIComponent(
    `${subjectLabel} Complete All-Blocks Exam-Night Master Guess Paper & Top 18 Solved Expected Questions`
  )}&subject=${encodeURIComponent(subjectLabel)}&lang=${encodeURIComponent(
    defaultLanguage
  )}&level=${encodeURIComponent(defaultLevel)}&autostart=1`;

  function handleShareWhatsApp() {
    const fallbackOrigin = (
      process.env.NEXT_PUBLIC_APP_URL?.trim() || "https://ashuteacher.vercel.app"
    ).replace(/\/+$/, "");
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/explore/${slug}`
        : `${fallbackOrigin}/explore/${slug}`;
    const msg = `🔥 Preparing for ${subjectLabel}? Check out this free AI Voice Blackboard + Complete Solved Guess Paper PDF in 100 languages (30 Free Credits, no card): ${url}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section className="rounded-3xl border border-amber-400/40 bg-gradient-to-br from-amber-500/15 via-slate-900 to-cyan-950/30 p-5 sm:p-7 shadow-xl space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-0.5 text-[10px] font-extrabold text-slate-950 uppercase tracking-wide">
            <Zap className="h-3 w-3 fill-current" />
            <span>
              Exam-Night Shortcut • Quick Pass From {quickPrice.display}
            </span>
          </div>
          <h2 className="text-lg sm:text-2xl font-extrabold text-white">
            Get the Complete {subjectLabel} Master Guess Paper &amp; Solved Dossier PDF
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Don&apos;t waste hours stitching chapters together. Generate{" "}
            <strong className="text-white">
              All Units Blueprint + Top 8 Long Answers + Top 10 Short Notes/MCQs + Formula/Memory Bank
            </strong>{" "}
            in one clean, printable PDF. Start free with <strong className="text-emerald-300">30 Free Credits</strong> or unlock instantly with{" "}
            <strong className="text-amber-300">
              {quickPrice.display} {isIndia ? "Quick UPI Pass" : "Quick Exam Pass"}
            </strong>{" "}
            (or share with 1 classmate on WhatsApp for +10 free credits!).
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 min-w-[230px]">
          <Link
            href={masterPaperHref}
            rel="nofollow"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 text-xs sm:text-sm font-extrabold text-slate-950 shadow-lg hover:brightness-110 transition"
          >
            <FileDown className="h-4 w-4" />
            <span>Generate Master Guess Paper PDF</span>
          </Link>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={promptPaywallModal}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-500/20 px-3.5 py-2.5 text-xs font-extrabold text-amber-200 hover:bg-amber-500/30 transition"
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>
                Pay {quickPrice.display} {isIndia ? "UPI" : ""}
              </span>
            </button>
            <button
              type="button"
              onClick={promptAuthModal}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25 transition"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>30 Free Cr</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-[11px] text-slate-300">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-medium">
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            {isIndia
              ? "Razorpay Verified UPI (GPay • PhonePe • Paytm • Cards)"
              : `Razorpay Global Checkout (Visa • Mastercard • 35+ Currencies)`}
          </span>
          <span>
            • {quickPrice.display} Quick Pass / {weekPrice.display} Exam Week Pass
          </span>
          <span>• Zero subscriptions • Auto-refund on AI errors</span>
        </div>
        <button
          type="button"
          onClick={handleShareWhatsApp}
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-200 hover:bg-emerald-500/25 transition"
        >
          <Share2 className="h-3 w-3" />
          <span>Share {subjectLabel} in WhatsApp Group</span>
        </button>
      </div>
    </section>
  );
}
