"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export default function CompoundInterestPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [principal, setPrincipal] = useState("100000");
  const [rate, setRate] = useState("9");
  const [years, setYears] = useState("5");
  const [frequency, setFrequency] = useState("1");

  const result = useMemo(() => {
    const p = parseFloat(principal);
    const r = parseFloat(rate);
    const t = parseFloat(years);
    const n = parseInt(frequency, 10);

    if (isNaN(p) || p <= 0 || isNaN(r) || r < 0 || isNaN(t) || t <= 0 || !n || n < 1) {
      return null;
    }

    const totalAmount = p * Math.pow(1 + r / 100 / n, n * t);
    const interest = totalAmount - p;

    return {
      principal: Math.round(p * 100) / 100,
      interest: Math.round(interest * 100) / 100,
      totalAmount: Math.round(totalAmount * 100) / 100,
    };
  }, [principal, rate, years, frequency]);

  const fmt = (val: number) =>
    val.toLocaleString(lang === "bn" ? "bn-BD" : "en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "চক্রবৃদ্ধি সুদ ক্যালকুলেটর (Compound Interest)"
        : "Compound Interest Calculator",
    subtitle:
      lang === "bn"
        ? "আসল টাকা, বার্ষিক সুদের হার ও মেয়াদ দিয়ে ভবিষ্যতের মোট অঙ্ক হিসাব করুন।"
        : "Calculate compound interest and future maturity value with flexible compounding.",
    principal: lang === "bn" ? "আসল টাকা" : "Principal Amount",
    rate: lang === "bn" ? "বার্ষিক সুদের হার (%)" : "Annual Rate (%)",
    years: lang === "bn" ? "মেয়াদ (বছর)" : "Time (Years)",
    frequency: lang === "bn" ? "চক্রবৃদ্ধির হার" : "Compounding",
    yearly: lang === "bn" ? "বাৎসরিক (১ বার)" : "Yearly (1/yr)",
    halfYearly: lang === "bn" ? "ষাণ্মাসিক (২ বার)" : "Half-Yearly (2/yr)",
    quarterly: lang === "bn" ? "ত্রৈমাসিক (৪ বার)" : "Quarterly (4/yr)",
    monthly: lang === "bn" ? "মাসিক (১২ বার)" : "Monthly (12/yr)",
    totalAmount: lang === "bn" ? "মোট প্রাপ্তি" : "Total Value",
    interest: lang === "bn" ? "মোট চক্রবৃদ্ধি সুদ" : "Total Interest",
    principalLabel: lang === "bn" ? "আসল বিনিয়োগ" : "Principal",
    currency: lang === "bn" ? "৳" : "",
    reset: lang === "bn" ? "ডিফল্টে ফেরান" : "Reset",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-sm font-medium text-emerald-400 hover:underline">
            {t.back}
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                lang === "bn"
                  ? "bg-emerald-500 text-slate-950"
                  : "border border-slate-700 text-slate-300 hover:bg-slate-900"
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                lang === "en"
                  ? "bg-emerald-500 text-slate-950"
                  : "border border-slate-700 text-slate-300 hover:bg-slate-900"
              }`}
            >
              English
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">{t.title}</h1>
        <p className="mt-2 text-sm text-slate-400">{t.subtitle}</p>

        <div className="mt-6 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.principal}</label>
            <input
              type="number"
              min="1"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.rate}</label>
            <input
              type="number"
              min="0"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.years}</label>
            <input
              type="number"
              min="0.5"
              step="0.5"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.frequency}</label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            >
              <option value="1">{t.yearly}</option>
              <option value="2">{t.halfYearly}</option>
              <option value="4">{t.quarterly}</option>
              <option value="12">{t.monthly}</option>
            </select>
          </div>
        </div>

        {result && (
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
              <div className="text-xs font-medium text-emerald-300">{t.totalAmount}</div>
              <div className="mt-2 text-2xl font-extrabold text-white">
                {t.currency}
                {fmt(result.totalAmount)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.interest}</div>
              <div className="mt-2 text-2xl font-bold text-emerald-400">
                {t.currency}
                {fmt(result.interest)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.principalLabel}</div>
              <div className="mt-2 text-2xl font-bold text-white">
                {t.currency}
                {fmt(result.principal)}
              </div>
            </div>
          </div>
        )}

        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setPrincipal("100000");
              setRate("9");
              setYears("5");
              setFrequency("1");
            }}
            className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-900"
          >
            {t.reset}
          </button>
        </div>
      </main>
    </div>
  );
}