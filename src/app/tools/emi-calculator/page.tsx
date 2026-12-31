"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export default function EmiCalculatorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [principal, setPrincipal] = useState("100000");
  const [annualRate, setAnnualRate] = useState("10");
  const [months, setMonths] = useState("12");

  const result = useMemo(() => {
    const p = parseFloat(principal);
    const rAnnual = parseFloat(annualRate);
    const n = parseInt(months, 10);

    if (!p || p <= 0 || isNaN(rAnnual) || rAnnual < 0 || !n || n <= 0) {
      return null;
    }

    const r = rAnnual / 12 / 100;
    let emi = 0;

    if (r === 0) {
      emi = p / n;
    } else {
      const factor = Math.pow(1 + r, n);
      emi = (p * r * factor) / (factor - 1);
    }

    const totalPayment = emi * n;
    const totalInterest = totalPayment - p;

    return {
      emi: Math.round(emi * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      totalPayment: Math.round(totalPayment * 100) / 100,
    };
  }, [principal, annualRate, months]);

  const fmt = (val: number) =>
    val.toLocaleString(lang === "bn" ? "bn-BD" : "en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "ইএমআই ক্যালকুলেটর (EMI Calculator)"
        : "Loan / EMI Calculator",
    subtitle:
      lang === "bn"
        ? "ঋণের পরিমাণ, বার্ষিক সুদের হার ও মেয়াদ দিয়ে মাসিক কিস্তি (EMI) হিসাব করুন।"
        : "Calculate your monthly EMI, total interest, and total payable amount.",
    principal: lang === "bn" ? "ঋণের পরিমাণ (টাকা)" : "Loan Amount",
    rate: lang === "bn" ? "বার্ষিক সুদের হার (%)" : "Annual Interest Rate (%)",
    tenure: lang === "bn" ? "মেয়াদ (মাস)" : "Tenure (Months)",
    monthlyEmi: lang === "bn" ? "মাসিক কিস্তি (EMI)" : "Monthly EMI",
    totalInterest: lang === "bn" ? "মোট সুদ" : "Total Interest",
    totalPayment: lang === "bn" ? "মোট পরিশোধ" : "Total Payment",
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

        <div className="mt-6 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:grid-cols-3">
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
              value={annualRate}
              onChange={(e) => setAnnualRate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.tenure}</label>
            <input
              type="number"
              min="1"
              value={months}
              onChange={(e) => setMonths(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
        </div>

        {result && (
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
              <div className="text-xs font-medium text-emerald-300">{t.monthlyEmi}</div>
              <div className="mt-2 text-2xl font-extrabold text-white">
                {t.currency}
                {fmt(result.emi)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.totalInterest}</div>
              <div className="mt-2 text-2xl font-bold text-amber-300">
                {t.currency}
                {fmt(result.totalInterest)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.totalPayment}</div>
              <div className="mt-2 text-2xl font-bold text-white">
                {t.currency}
                {fmt(result.totalPayment)}
              </div>
            </div>
          </div>
        )}

        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setPrincipal("100000");
              setAnnualRate("10");
              setMonths("12");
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