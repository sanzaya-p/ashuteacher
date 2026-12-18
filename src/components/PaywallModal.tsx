"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Zap,
  X,
  ArrowRight,
  CheckCircle2,
  Smartphone,
  Loader2,
  ShieldCheck,
  Share2,
} from "lucide-react";
import {
  notifyWalletUpdated,
  promptAuthModal,
  subscribePaywall,
} from "@/lib/client-api";
import {
  CREDIT_PACKS,
  detectDefaultCurrencyCode,
  getPackPriceForCurrency,
} from "@/lib/credit-packs";

function loadRazorpayCheckout(): Promise<boolean> {
  return new Promise((resolve) => {
    const win = window as unknown as {
      Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
    };
    if (typeof window !== "undefined" && win.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function PaywallModal() {
  const [open, setOpen] = useState(false);
  const [buyingPackId, setBuyingPackId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);
  const [razorpayReady, setRazorpayReady] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [creditsBalance, setCreditsBalance] = useState<number | null>(null);
  const [currencyCode, setCurrencyCode] = useState<string>("INR");

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      setCurrencyCode(detectDefaultCurrencyCode(tz));
    } catch {
      // keep INR fallback
    }
    return subscribePaywall(() => {
      setStatusMsg(null);
      setOpen(true);
      fetch("/api/billing/wallet")
        .then((r) => (r.ok ? r.json() : null))
        .then((w) => {
          if (w?.gateways?.razorpayEnabled) {
            setRazorpayReady(true);
          }
          if (w?.userId) setUserId(w.userId);
          if (typeof w?.creditsBalance === "number") {
            setCreditsBalance(w.creditsBalance);
          }
        })
        .catch(() => null);
    });
  }, []);

  function handleWhatsAppReferralUnlock() {
    const fallbackOrigin = (
      process.env.NEXT_PUBLIC_APP_URL?.trim() || "https://ashuteacher.vercel.app"
    ).replace(/\/+$/, "");
    const base =
      typeof window !== "undefined"
        ? window.location.origin
        : fallbackOrigin;
    const refUrl = userId ? `${base}/ignou?ref=${encodeURIComponent(userId)}` : `${base}/ignou`;
    const msg = `🔥 Preparing for exams? Try AshuTeacher AI Voice Blackboard — type any IGNOU/Board course code or upload past question papers for instant voice-explained solutions & printable Master Guess Paper PDFs in English, Hindi, Odia & 95 languages. Sign up free with my link so we BOTH get bonus credits (40 total free!): ${refUrl}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  if (!open) return null;

  async function handleInstantUpiCheckout(packId: string) {
    setBuyingPackId(packId);
    setStatusMsg(null);
    try {
      const loaded = await loadRazorpayCheckout();
      const win = window as unknown as {
        Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
      };
      if (!loaded || !win.Razorpay) {
        throw new Error("Could not load UPI checkout SDK. Try Credit Store below.");
      }

      const orderRes = await fetch("/api/billing/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packId, currency: currencyCode }),
      });
      const orderData = await orderRes.json();
      if (orderRes.status === 403) {
        setOpen(false);
        promptAuthModal();
        return;
      }
      if (!orderRes.ok) {
        throw new Error(orderData.error || "Could not start UPI checkout.");
      }

      const rzp = new win.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "AshuTeacher",
        description: orderData.packName,
        order_id: orderData.orderId,
        prefill: {
          name: orderData.userName,
          email: orderData.userEmail,
        },
        theme: { color: "#06b6d4" },
        handler: async (response: Record<string, string>) => {
          const verifyRes = await fetch("/api/billing/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          const verifyData = await verifyRes.json();
          if (verifyRes.ok) {
            notifyWalletUpdated(verifyData.creditsBalance);
            setStatusMsg({
              type: "success",
              text: `Credits unlocked! New balance: ${verifyData.creditsBalance} credits.`,
            });
            setTimeout(() => setOpen(false), 1400);
          } else {
            setStatusMsg({
              type: "error",
              text: verifyData.error || "Payment verification failed",
            });
          }
        },
      });
      rzp.open();
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err instanceof Error ? err.message : "Checkout failed",
      });
    } finally {
      setBuyingPackId(null);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-cyan-500/30 bg-slate-900 p-6 sm:p-8 shadow-2xl">
        <button
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 text-slate-950 shadow-lg">
            <Zap className="h-6 w-6 fill-current" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Unlock Your Complete Exam Pack Instantly
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              One-time {currencyCode === "INR" ? "UPI/Card" : "Card"} packs from{" "}
              <strong className="text-amber-300">
                {getPackPriceForCurrency("night", currencyCode).display}
              </strong>{" "}
              — zero subscriptions &amp; credits never expire.
              {creditsBalance !== null && (
                <span className="ml-2 inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-bold text-cyan-200">
                  Your Balance: {creditsBalance} cr
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Indian UPI & Global Payment Trust Strip */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-2 text-[11px] font-semibold text-emerald-200">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            Razorpay Verified UPI (GPay • PhonePe • Paytm • Cards)
          </span>
          <span>• Instant 2-sec auto-credit</span>
          <span>• Built by NextGen Education (7,500+ IGNOU learners)</span>
        </div>

        {statusMsg && (
          <div
            className={`mt-3 rounded-xl border px-4 py-2.5 text-xs font-semibold ${
              statusMsg.type === "success"
                ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                : "border-rose-400/40 bg-rose-500/15 text-rose-200"
            }`}
          >
            {statusMsg.text}
          </div>
        )}

        <div className="my-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CREDIT_PACKS.map((pack) => {
            const isLoading = buyingPackId === pack.id;
            const localQuote = getPackPriceForCurrency(pack.id, currencyCode);
            return (
              <div
                key={pack.id}
                className={`rounded-2xl border p-4 flex flex-col justify-between ${
                  pack.id === "night"
                    ? "border-amber-400/60 bg-amber-500/10"
                    : pack.badge === "MOST POPULAR"
                      ? "border-cyan-400 bg-cyan-500/10"
                      : "border-white/10 bg-slate-950/70"
                }`}
              >
                <div>
                  {pack.badge && (
                    <span
                      className={`inline-block mb-2 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                        pack.id === "night"
                          ? "bg-amber-400 text-slate-950"
                          : "bg-cyan-400/20 text-cyan-300"
                      }`}
                    >
                      {pack.badge}
                    </span>
                  )}
                  <h3 className="text-sm font-bold text-white">{pack.name}</h3>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-2xl font-extrabold text-white">
                      {localQuote.display}
                    </span>
                    <span className="text-xs text-slate-400">
                      {currencyCode === "INR" ? `/ $${pack.priceUsd}` : `/ ₹${pack.priceInr}`}
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-semibold text-cyan-300">
                    +{pack.credits} Credits
                  </div>
                  <ul className="mt-3 space-y-1 text-[11px] text-slate-300">
                    {pack.features.slice(0, 2).map((f) => (
                      <li key={f} className="flex items-start gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {razorpayReady ? (
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => handleInstantUpiCheckout(pack.id)}
                    className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition disabled:opacity-50 ${
                      pack.id === "night"
                        ? "bg-amber-400 text-slate-950 hover:bg-amber-300"
                        : "bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/30"
                    }`}
                  >
                    {isLoading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Smartphone className="h-3.5 w-3.5" />
                    )}
                    <span>
                      Pay {localQuote.display} {currencyCode === "INR" ? "UPI" : "Now"}
                    </span>
                  </button>
                ) : (
                  <Link
                    href="/pricing"
                    onClick={() => setOpen(false)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-bold text-white hover:bg-white/10 transition"
                  >
                    <span>Buy {localQuote.display} →</span>
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {/* Viral Zero-Cash Alternative: Share on WhatsApp to Unlock +10 Free Credits */}
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-emerald-400/35 bg-gradient-to-r from-emerald-500/15 via-slate-950/80 to-cyan-500/10 px-4 py-3">
          <div className="space-y-0.5">
            <div className="text-xs font-extrabold text-emerald-300">
              🎁 Short on cash? Unlock +10 Free Credits on WhatsApp!
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              Share your personal link in your class group — when <strong>1 classmate</strong> signs up free, you <strong>BOTH get +10 Credits</strong> automatically (enough to unlock a 35-Credit Master Guess Paper PDF free!).
            </p>
          </div>
          <button
            type="button"
            onClick={handleWhatsAppReferralUnlock}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-emerald-400 transition"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Share on WhatsApp (+10 cr)</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            <span>Failed AI requests auto-refund credits immediately</span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setOpen(false)}
              className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
            >
              Maybe Later
            </button>
            <Link
              href="/pricing"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2 text-xs font-bold text-white shadow-lg hover:brightness-110 transition"
            >
              35+ Currencies &amp; Full Store
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
