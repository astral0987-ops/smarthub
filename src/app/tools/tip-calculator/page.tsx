"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export default function TipCalculatorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [billAmount, setBillAmount] = useState("1200");
  const [tipPercent, setTipPercent] = useState("10");
  const [people, setPeople] = useState("3");

  const result = useMemo(() => {
    const bill = parseFloat(billAmount);
    const tipPct = parseFloat(tipPercent);
    const count = parseInt(people, 10);

    if (isNaN(bill) || bill < 0 || isNaN(tipPct) || tipPct < 0 || !count || count < 1) {
      return null;
    }

    const tipAmount = (bill * tipPct) / 100;
    const totalAmount = bill + tipAmount;
    const perPerson = totalAmount / count;
    const tipPerPerson = tipAmount / count;

    return {
      tipAmount: Math.round(tipAmount * 100) / 100,
      totalAmount: Math.round(totalAmount * 100) / 100,
      perPerson: Math.round(perPerson * 100) / 100,
      tipPerPerson: Math.round(tipPerPerson * 100) / 100,
    };
  }, [billAmount, tipPercent, people]);

  const fmt = (val: number) =>
    val.toLocaleString(lang === "bn" ? "bn-BD" : "en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "টিপ ও বিল ভাগ ক্যালকুলেটর (Tip Calculator)"
        : "Tip & Split Bill Calculator",
    subtitle:
      lang === "bn"
        ? "মোট বিল, টিপের হার ও মানুষের সংখ্যা দিয়ে মাথাপিছু হিসাব বের করুন।"
        : "Calculate tip amount, total bill, and per-person split quickly.",
    bill: lang === "bn" ? "মোট বিল" : "Bill Amount",
    tip: lang === "bn" ? "টিপ (%)" : "Tip (%)",
    people: lang === "bn" ? "জনসংখ্যা" : "People",
    tipAmount: lang === "bn" ? "মোট টিপ" : "Total Tip",
    totalAmount: lang === "bn" ? "সর্বমোট বিল" : "Total Bill",
    perPerson: lang === "bn" ? "জনপ্রতি পরিশোধ" : "Per Person",
    tipPerPerson: lang === "bn" ? "জনপ্রতি টিপ" : "Tip Per Person",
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
            <label className="block text-sm font-medium text-slate-300">{t.bill}</label>
            <input
              type="number"
              min="0"
              value={billAmount}
              onChange={(e) => setBillAmount(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.tip}</label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={tipPercent}
              onChange={(e) => setTipPercent(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["5", "10", "15", "20"].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setTipPercent(preset)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                    tipPercent === preset
                      ? "bg-emerald-500 text-slate-950"
                      : "border border-slate-700 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  {preset}%
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.people}</label>
            <input
              type="number"
              min="1"
              value={people}
              onChange={(e) => setPeople(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
        </div>

        {result && (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
              <div className="text-xs font-medium text-emerald-300">{t.perPerson}</div>
              <div className="mt-2 text-2xl font-extrabold text-white">
                {t.currency}
                {fmt(result.perPerson)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.totalAmount}</div>
              <div className="mt-2 text-2xl font-bold text-white">
                {t.currency}
                {fmt(result.totalAmount)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.tipAmount}</div>
              <div className="mt-2 text-2xl font-bold text-amber-300">
                {t.currency}
                {fmt(result.tipAmount)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.tipPerPerson}</div>
              <div className="mt-2 text-2xl font-bold text-emerald-300">
                {t.currency}
                {fmt(result.tipPerPerson)}
              </div>
            </div>
          </div>
        )}

        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setBillAmount("1200");
              setTipPercent("10");
              setPeople("3");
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