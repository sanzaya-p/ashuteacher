"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Coins,
  Zap,
  CheckCircle2,
  ShieldCheck,
  History,
  Loader2,
  Sparkles,
  CreditCard,
  Smartphone,
} from "lucide-react";
import {
  CREDIT_PACKS,
  CREDIT_COSTS,
  WORLD_CURRENCIES,
  getPackPriceForCurrency,
  detectDefaultCurrencyCode,
} from "@/lib/credit-packs";
import { notifyWalletUpdated, promptAuthModal } from "@/lib/client-api";

interface WalletResponse {
  authenticated: boolean;
  creditsBalance: number;
  planTier: string;
  transactions: Array<{
    id: string;
    amount: number;
    balanceAfter: number;
    type: string;
    description: string;
    createdAt: string;
  }>;
  gateways: {
    razorpayEnabled: boolean;
    razorpayKeyId: string | null;
    lemonSqueezyEnabled: boolean;
    sandboxEnabled: boolean;
  };
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && window.Razorpay) {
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

export default function PricingPage() {
  const [wallet, setWallet] = useState<WalletResponse | null>(null);
  const [currency, setCurrency] = useState<string>("INR");
  const [processingPack, setProcessingPack] = useState<string | null>(null);
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function refreshWallet() {
    const res = await fetch("/api/billing/wallet");
    if (res.ok) {
      const data = await res.json();
      setWallet(data);
    }
  }

  useEffect(() => {
    refreshWallet();
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      setCurrency(detectDefaultCurrencyCode(tz));
    } catch {
      // Keep default INR
    }
  }, []);

  async function handleRazorpayCheckout(
    packId: string,
    selectedCurrency: string = currency
  ) {
    if (!wallet?.authenticated) {
      promptAuthModal();
      return;
    }

    setProcessingPack(packId);
    setBanner(null);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        throw new Error("Could not load Razorpay checkout SDK.");
      }

      const orderRes = await fetch("/api/billing/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packId, currency: selectedCurrency }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.error || "Failed to initialize UPI/Card order");
      }

      const rzp = new window.Razorpay({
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
            setBanner({
              type: "success",
              text: `Payment successful! Your Study Wallet now has ${verifyData.creditsBalance} credits.`,
            });
            refreshWallet();
          } else {
            setBanner({
              type: "error",
              text: verifyData.error || "Signature verification failed",
            });
          }
        },
      });

      rzp.open();
    } catch (err) {
      setBanner({
        type: "error",
        text: err instanceof Error ? err.message : "Checkout failed",
      });
    } finally {
      setProcessingPack(null);
    }
  }

  async function handleGlobalCheckout(packId: string) {
    if (!wallet?.authenticated) {
      promptAuthModal();
      return;
    }

    setProcessingPack(packId);
    setBanner(null);
    try {
      const res = await fetch("/api/billing/lemonsqueezy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not start checkout");
      window.location.href = data.checkoutUrl;
    } catch (err) {
      setBanner({
        type: "error",
        text: err instanceof Error ? err.message : "Global checkout failed",
      });
    } finally {
      setProcessingPack(null);
    }
  }

  async function handleSandboxTopUp(packId: string) {
    if (!wallet?.authenticated) {
      promptAuthModal();
      return;
    }

    setProcessingPack(packId);
    setBanner(null);
    try {
      const res = await fetch("/api/billing/sandbox", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sandbox purchase failed");

      notifyWalletUpdated(data.creditsBalance);
      setBanner({
        type: "success",
        text: `Sandbox Top-Up Complete! Added ${data.packName} — New Balance: ${data.creditsBalance} Credits.`,
      });
      refreshWallet();
    } catch (err) {
      setBanner({
        type: "error",
        text: err instanceof Error ? err.message : "Sandbox top-up failed",
      });
    } finally {
      setProcessingPack(null);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-8 space-y-8">
      {/* Header & Current Wallet Balance */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Coins className="h-7 w-7 text-amber-400" />
            Pay-Per-Use Study Credits
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            No subscriptions. Buy credits only when you need them — credits never expire.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Universal 35+ World Currency Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900 p-1 text-xs font-bold">
            {(["INR", "USD", "EUR", "GBP", "AED"] as const).map((code) => {
              const cfg = WORLD_CURRENCIES.find((c) => c.code === code)!;
              return (
                <button
                  key={code}
                  onClick={() => setCurrency(code)}
                  className={`rounded-lg px-2.5 py-1.5 transition ${
                    currency === code
                      ? "bg-cyan-500 text-slate-950"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {cfg.flag} {cfg.code} ({cfg.symbol.trim()})
                </button>
              );
            })}
            <select
              aria-label="Select any world currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="rounded-lg border border-cyan-500/30 bg-slate-950 px-2.5 py-1.5 text-xs font-bold text-cyan-200 focus:border-cyan-400 focus:outline-none cursor-pointer"
            >
              {WORLD_CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code} — {c.name} ({c.prices.starter.display})
                </option>
              ))}
            </select>
          </div>

          {wallet?.authenticated && (
            <div className="flex items-center gap-2 rounded-2xl border border-amber-400/30 bg-amber-500/15 px-4 py-2.5">
              <Zap className="h-5 w-5 text-amber-400 fill-current" />
              <div>
                <div className="text-xs text-amber-200/80">Your Balance</div>
                <div className="text-base font-extrabold text-white">
                  {wallet.creditsBalance} Credits
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {banner && (
        <div
          className={`rounded-2xl border px-5 py-3.5 text-sm font-medium ${
            banner.type === "success"
              ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-100"
              : "border-rose-400/40 bg-rose-500/15 text-rose-100"
          }`}
        >
          {banner.text}
        </div>
      )}

      {/* Free Starter + BYOK Tier Banner (Always SSR-visible) */}
      <section className="rounded-3xl border border-emerald-400/35 bg-gradient-to-r from-emerald-500/15 via-cyan-500/10 to-slate-900 p-6 sm:p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-0.5 text-[11px] font-bold text-emerald-200">
            <Sparkles className="h-3.5 w-3.5" />
            <span>FREE FOREVER OPTION • NO CREDIT CARD REQUIRED</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Free Starter — ₹0 / $0 <span className="text-sm font-semibold text-emerald-300">(+30 Welcome Study Credits)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Every new account starts with <strong>30 free credits</strong> (up to 15 interactive voice blackboard lessons or 7 solved exam papers). Plus, revisiting saved lessons, voice narration, PDF export, instant demos, and <strong>Bring Your Own Gemini API Key (BYOK)</strong> are always ₹0 / $0.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {!wallet?.authenticated ? (
            <button
              onClick={promptAuthModal}
              className="rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg hover:brightness-110 transition"
            >
              Claim 30 Free Credits
            </button>
          ) : (
            <Link
              href="/classroom"
              className="rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg hover:brightness-110 transition"
            >
              Open AI Classroom →
            </Link>
          )}
          <Link
            href="/settings"
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold text-slate-200 hover:bg-white/10 transition"
          >
            Use Own Gemini Key (₹0)
          </Link>
        </div>
      </section>

      {/* Razorpay UPI & Student Trust Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-400/25 bg-slate-900/90 px-5 py-3 text-xs text-slate-200">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-semibold">
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            Razorpay Verified UPI (GPay • PhonePe • Paytm • Cards)
          </span>
          <span className="text-slate-300">• Instant 2-second auto-credit</span>
          <span className="text-slate-300">• Zero recurring subscription</span>
        </div>
        <span className="text-[11px] text-slate-400">
          Independent AI platform by the creator of <strong className="text-white">NextGen Education</strong> (7,500+ IGNOU learners)
        </span>
      </div>

      {/* Credit Pack Cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CREDIT_PACKS.map((pack) => {
          const isPopular = pack.badge === "MOST POPULAR";
          const loading = processingPack === pack.id;
          const localizedQuote = getPackPriceForCurrency(pack.id, currency);

          return (
            <div
              key={pack.id}
              className={`relative flex flex-col justify-between rounded-3xl border p-6 sm:p-7 transition ${
                isPopular
                  ? "border-cyan-400 bg-gradient-to-b from-slate-900 via-[#101d35] to-slate-950 shadow-2xl shadow-cyan-950/40"
                  : "border-white/10 bg-slate-900/75"
              }`}
            >
              {pack.badge && (
                <span className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-3 py-1 text-[10px] font-extrabold tracking-wider text-slate-950 shadow">
                  {pack.badge}
                </span>
              )}

              <div>
                <h2 className="text-xl font-bold text-white">{pack.name}</h2>
                <p className="text-xs text-slate-400 mt-1">{pack.tagline}</p>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-white">
                    {localizedQuote.display}
                  </span>
                  <span className="text-xs text-slate-400">
                    {localizedQuote.currency} • one-time ({currency === "INR" ? `$${pack.priceUsd} USD` : `₹${pack.priceInr} INR`})
                  </span>
                </div>

                <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 border border-amber-400/30 px-2.5 py-1 text-xs font-bold text-amber-300">
                  <Zap className="h-3.5 w-3.5 fill-current" />+{pack.credits}{" "}
                  Study Credits
                </div>

                <ul className="mt-6 space-y-2.5 text-xs text-slate-200">
                  {pack.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 space-y-2">
                {!wallet?.authenticated && (
                  <button
                    onClick={promptAuthModal}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110 transition"
                  >
                    <CreditCard className="h-4 w-4" />
                    Sign In to Buy ({localizedQuote.display})
                  </button>
                )}

                {wallet?.authenticated && currency === "INR" && wallet?.gateways?.razorpayEnabled && (
                  <button
                    onClick={() => handleRazorpayCheckout(pack.id, "INR")}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110 disabled:opacity-50 transition"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Smartphone className="h-4 w-4" />
                    )}
                    Pay {localizedQuote.display} via UPI / Card
                  </button>
                )}

                {wallet?.authenticated && currency !== "INR" && wallet?.gateways?.lemonSqueezyEnabled && (
                  <button
                    onClick={() => handleGlobalCheckout(pack.id)}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110 disabled:opacity-50 transition"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <CreditCard className="h-4 w-4" />
                    )}
                    Buy for {localizedQuote.display} (Global Checkout)
                  </button>
                )}

                {wallet?.authenticated &&
                  currency !== "INR" &&
                  !wallet?.gateways?.lemonSqueezyEnabled &&
                  wallet?.gateways?.razorpayEnabled && (
                    <button
                      onClick={() => handleRazorpayCheckout(pack.id, currency)}
                      disabled={loading}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110 disabled:opacity-50 transition"
                    >
                      {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <CreditCard className="h-4 w-4" />
                      )}
                      Pay {localizedQuote.display} ({localizedQuote.currency}) via International Card
                    </button>
                  )}

                {/* Local Dev Sandbox Button so founder can test full flow immediately for ₹0 */}
                {wallet?.authenticated && wallet?.gateways?.sandboxEnabled && (
                  <button
                    onClick={() => handleSandboxTopUp(pack.id)}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/15 py-2.5 text-xs font-bold text-amber-200 hover:bg-amber-500/25 disabled:opacity-50 transition"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4 text-amber-400" />
                    )}
                    Test Top-Up (+{pack.credits} Credits — Dev Sandbox)
                  </button>
                )}

                {wallet?.authenticated &&
                  !wallet?.gateways?.razorpayEnabled &&
                  !wallet?.gateways?.lemonSqueezyEnabled &&
                  !wallet?.gateways?.sandboxEnabled && (
                    <div className="rounded-xl border border-white/10 bg-slate-950 p-2.5 text-center text-xs text-slate-400">
                      Live checkout temporarily unavailable — use your free credits or connect your own Gemini key in Settings.
                    </div>
                  )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Transparent Credit Cost Guide + Ledger */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/70 p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-cyan-400" />
            How Study Credits Work
          </h3>
          <div className="divide-y divide-white/10 text-xs">
            <div className="flex justify-between py-2.5">
              <span className="text-slate-300">
                Raise Hand Doubt Q&A / Contextual Tools
              </span>
              <span className="font-bold text-cyan-300">
                {CREDIT_COSTS.DOUBT} Credit
              </span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-slate-300">3D Active-Recall Flashcard Deck</span>
              <span className="font-bold text-cyan-300">
                {CREDIT_COSTS.FLASHCARDS} Credit
              </span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-slate-300">
                Interactive Blackboard Lesson / Story / Cheat Sheet
              </span>
              <span className="font-bold text-cyan-300">
                {CREDIT_COSTS.LESSON} Credits
              </span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-slate-300">
                Structured Interactive MCQ Quiz
              </span>
              <span className="font-bold text-cyan-300">
                {CREDIT_COSTS.QUIZ} Credits
              </span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-slate-300">
                Full Exam Paper Step-by-Step Solver (PDF/Image)
              </span>
              <span className="font-bold text-cyan-300">
                {CREDIT_COSTS.SOLVE_PAPER} Credits
              </span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-slate-300">
                Multi-Module AI Course Curriculum
              </span>
              <span className="font-bold text-cyan-300">
                {CREDIT_COSTS.COURSE} Credits
              </span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-amber-200 font-semibold">
                🔥 Complete Master Guess Paper PDF (All Blocks + 18 Solved Qs)
              </span>
              <span className="font-bold text-amber-300">
                {CREDIT_COSTS.MASTER_PAPER} Credits
              </span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 pt-1">
            Voice narration, revisiting saved lessons, practicing existing quizzes, and exporting PDFs are 100% free! If an AI request ever fails, credits are refunded automatically.
          </p>
        </section>

        {/* Wallet Transaction History */}
        <section className="lg:col-span-7 rounded-3xl border border-white/10 bg-slate-900/70 p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <History className="h-5 w-5 text-cyan-400" />
            Credit Wallet Ledger
          </h3>

          {!wallet?.authenticated ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-slate-950/50 p-8 text-center">
              <p className="text-sm text-slate-300 mb-3">
                Sign in to claim your 30 Free Credits and view your wallet history.
              </p>
              <button
                onClick={promptAuthModal}
                className="rounded-xl bg-cyan-500 px-5 py-2 text-xs font-bold text-slate-950"
              >
                Sign In / Create Account
              </button>
            </div>
          ) : wallet.transactions.length === 0 ? (
            <p className="text-xs text-slate-400">No credit transactions yet.</p>
          ) : (
            <div className="max-h-72 overflow-y-auto divide-y divide-white/10 pr-1">
              {wallet.transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between py-2.5 text-xs"
                >
                  <div>
                    <div className="font-semibold text-white">
                      {tx.description}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {new Date(tx.createdAt).toLocaleString()} • Balance:{" "}
                      {tx.balanceAfter}
                    </div>
                  </div>
                  <span
                    className={`font-mono font-bold ${
                      tx.amount >= 0 ? "text-emerald-400" : "text-amber-300"
                    }`}
                  >
                    {tx.amount >= 0 ? `+${tx.amount}` : tx.amount}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Pricing, Privacy & Refund FAQ */}
      <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 sm:p-8 space-y-5">
        <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-400" />
          Pricing, Privacy &amp; Refund FAQ
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 space-y-1.5">
            <h4 className="font-bold text-white">Are there any recurring subscriptions?</h4>
            <p className="text-slate-400 leading-relaxed">
              Never. AshuTeacher is strictly pay-per-use. Start with 30 free credits (no card required), buy a one-time pack only if you want more, or connect your own Gemini API key in Settings for ₹0.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 space-y-1.5">
            <h4 className="font-bold text-white">Do Study Credits expire or get wasted on errors?</h4>
            <p className="text-slate-400 leading-relaxed">
              Purchased credits never expire. If any AI generation fails or times out, the system refunds your credits automatically. Unused pack purchases are covered by our{" "}
              <Link href="/legal#refunds" className="text-cyan-400 underline">
                Refund Policy
              </Link>.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 space-y-1.5">
            <h4 className="font-bold text-white">How is my study data &amp; uploaded PDF handled?</h4>
            <p className="text-slate-400 leading-relaxed">
              Uploaded exam papers and notes are processed solely to generate your lesson or solution—never sold or shared with third-party advertisers. See our{" "}
              <Link href="/legal#privacy" className="text-cyan-400 underline">
                Privacy Policy
              </Link>.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 space-y-1.5">
            <h4 className="font-bold text-white">How accurate are AI blackboard solutions?</h4>
            <p className="text-slate-400 leading-relaxed">
              Powered by Gemini 3 Flash with step-by-step LaTeX derivations and structured viva checks. As with any AI tutor, we encourage students to cross-verify critical formulas against official syllabi.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
        <Link href="/legal#terms" className="hover:text-white underline-offset-4 hover:underline">
          Terms &amp; Conditions
        </Link>
        <Link href="/legal#privacy" className="hover:text-white underline-offset-4 hover:underline">
          Privacy Policy
        </Link>
        <Link href="/legal#refunds" className="hover:text-white underline-offset-4 hover:underline">
          Cancellation &amp; Refund Policy
        </Link>
        <Link href="/legal#delivery" className="hover:text-white underline-offset-4 hover:underline">
          Digital Delivery Policy
        </Link>
        <Link href="/legal#contact" className="hover:text-white underline-offset-4 hover:underline">
          Contact Us
        </Link>
      </footer>
    </div>
  );
}
