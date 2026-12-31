"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export default function SalaryCalculatorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [monthlyGross, setMonthlyGross] = useState("60000");
  const [bonusMonths, setBonusMonths] = useState("2");
  const [taxRate, setTaxRate] = useState("5");
  const [pfRate, setPfRate] = useState("5");

  const result = useMemo(() => {
    const gross = parseFloat(monthlyGross);
    const bonus = parseFloat(bonusMonths);
    const tax = parseFloat(taxRate);
    const pf = parseFloat(pfRate);

    if (
      isNaN(gross) ||
      gross < 0 ||
      isNaN(bonus) ||
      bonus < 0 ||
      isNaN(tax) ||
      tax < 0 ||
      isNaN(pf) ||
      pf < 0
    ) {
      return null;
    }

    const monthlyTax = (gross * tax) / 100;
    const monthlyPf = (gross * pf) / 100;
    const monthlyNet = Math.max(0, gross - monthlyTax - monthlyPf);

    const annualGross = gross * (12 + bonus);
    const annualTax = monthlyTax * 12;
    const annualPf = monthlyPf * 12;
    const annualNet = Math.max(0, annualGross - annualTax - annualPf);

    return {
      monthlyNet: Math.round(monthlyNet),
      monthlyTax: Math.round(monthlyTax),
      monthlyPf: Math.round(monthlyPf),
      annualGross: Math.round(annualGross),
      annualNet: Math.round(annualNet),
    };
  }, [monthlyGross, bonusMonths, taxRate, pfRate]);

  const fmt = (val: number) =>
    val.toLocaleString(lang === "bn" ? "bn-BD" : "en-US");

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "বেতন ও টেক-হোম ক্যালকুলেটর"
        : "Salary & Take-Home Calculator",
    subtitle:
      lang === "bn"
        ? "মাসিক গ্রস বেতন, বোনাস ও আনুমানিক কর/PF বাদ দিয়ে হাতে পাওয়া বেতন দেখুন।"
        : "Estimate monthly and annual take-home pay after tax and PF deductions.",
    gross: lang === "bn" ? "মাসিক গ্রস বেতন" : "Monthly Gross Salary",
    bonus: lang === "bn" ? "বার্ষিক বোনাস (মাসের হিসাবে)" : "Annual Bonus (months)",
    tax: lang === "bn" ? "আনুমানিক কর (%)" : "Estimated Tax (%)",
    pf: lang === "bn" ? "প্রভিডেন্ট ফান্ড / PF (%)" : "Provident Fund / PF (%)",
    monthlyNet: lang === "bn" ? "মাসিক টেক-হোম" : "Monthly Take-Home",
    monthlyTax: lang === "bn" ? "মাসিক কর" : "Monthly Tax",
    monthlyPf: lang === "bn" ? "মাসিক PF" : "Monthly PF",
    annualNet: lang === "bn" ? "বার্ষিক নেট আয়" : "Annual Net Pay",
    annualGross: lang === "bn" ? "বার্ষিক গ্রস (বোনাসসহ)" : "Annual Gross",
    currency: lang === "bn" ? "৳" : "",
    reset: lang === "bn" ? "ডিফল্টে ফেরান" : "Reset",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Link className="text-sm font-medium text-emerald-400 hover:underline" href="/">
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
            <label className="block text-sm font-medium text-slate-300">{t.gross}</label>
            <input
              type="number"
              min="0"
              value={monthlyGross}
              onChange={(e) => setMonthlyGross(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.bonus}</label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={bonusMonths}
              onChange={(e) => setBonusMonths(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.tax}</label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.5"
              value={taxRate}
              onChange={(e) => setTaxRate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.pf}</label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.5"
              value={pfRate}
              onChange={(e) => setPfRate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
        </div>

        {result && (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
              <div className="text-xs font-medium text-emerald-300">{t.monthlyNet}</div>
              <div className="mt-2 text-2xl font-extrabold text-white">
                {t.currency}
                {fmt(result.monthlyNet)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.annualNet}</div>
              <div className="mt-2 text-2xl font-bold text-emerald-400">
                {t.currency}
                {fmt(result.annualNet)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.annualGross}</div>
              <div className="mt-2 text-2xl font-bold text-white">
                {t.currency}
                {fmt(result.annualGross)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.monthlyTax}</div>
              <div className="mt-2 text-xl font-bold text-amber-300">
                {t.currency}
                {fmt(result.monthlyTax)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center col-span-2 sm:col-span-2">
              <div className="text-xs font-medium text-slate-400">{t.monthlyPf}</div>
              <div className="mt-2 text-xl font-bold text-slate-200">
                {t.currency}
                {fmt(result.monthlyPf)}
              </div>
            </div>
          </div>
        )}

        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setMonthlyGross("60000");
              setBonusMonths("2");
              setTaxRate("5");
              setPfRate("5");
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