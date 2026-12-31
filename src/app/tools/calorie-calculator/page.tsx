"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

export default function CalorieCalculatorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState("25");
  const [weight, setWeight] = useState("65");
  const [height, setHeight] = useState("170");
  const [activity, setActivity] = useState("1.55");

  const result = useMemo(() => {
    const a = parseFloat(age);
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const factor = parseFloat(activity);

    if (isNaN(a) || a <= 0 || isNaN(w) || w <= 0 || isNaN(h) || h <= 0 || isNaN(factor)) {
      return null;
    }

    const bmr =
      gender === "male"
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161;

    const maintenance = bmr * factor;

    return {
      bmr: Math.round(bmr),
      maintenance: Math.round(maintenance),
      loss: Math.round(maintenance - 500),
      gain: Math.round(maintenance + 500),
    };
  }, [gender, age, weight, height, activity]);

  const fmt = (val: number) => val.toLocaleString(lang === "bn" ? "bn-BD" : "en-US");

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "BMR ও দৈনিক ক্যালোরি ক্যালকুলেটর"
        : "BMR & Daily Calorie Calculator",
    subtitle:
      lang === "bn"
        ? "বয়স, ওজন, উচ্চতা ও অ্যাক্টিভিটি লেভেল দিয়ে দৈনিক ক্যালোরির চাহিদা জানুন।"
        : "Estimate your Basal Metabolic Rate (BMR) and daily calorie targets.",
    gender: lang === "bn" ? "লিঙ্গ" : "Gender",
    male: lang === "bn" ? "পুরুষ" : "Male",
    female: lang === "bn" ? "মহিলা" : "Female",
    age: lang === "bn" ? "বয়স (বছর)" : "Age (years)",
    weight: lang === "bn" ? "ওজন (কেজি)" : "Weight (kg)",
    height: lang === "bn" ? "উচ্চতা (সেমি)" : "Height (cm)",
    activity: lang === "bn" ? "দৈনিক অ্যাক্টিভিটি" : "Activity Level",
    actSedentary: lang === "bn" ? "খুব কম (অফিস/বসে থাকা)" : "Sedentary (little/no exercise)",
    actLight: lang === "bn" ? "হালকা (সপ্তাহে ১–৩ দিন)" : "Light (1–3 days/week)",
    actModerate: lang === "bn" ? "মাঝারি (সপ্তাহে ৩–৫ দিন)" : "Moderate (3–5 days/week)",
    actActive: lang === "bn" ? "বেশি (সপ্তাহে ৬–৭ দিন)" : "Active (6–7 days/week)",
    bmrLabel: "BMR / দিন",
    maintainLabel: lang === "bn" ? "ওজন ধরে রাখতে" : "Maintain Weight",
    lossLabel: lang === "bn" ? "ওজন কমাতে (-৫০০)" : "Weight Loss (-500)",
    gainLabel: lang === "bn" ? "ওজন বাড়াতে (+৫০০)" : "Weight Gain (+500)",
    kcal: lang === "bn" ? "ক্যালোরি" : "kcal",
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

        <div className="mt-6 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.gender}</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as "male" | "female")}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            >
              <option value="male">{t.male}</option>
              <option value="female">{t.female}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.age}</label>
            <input
              type="number"
              min="1"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.weight}</label>
            <input
              type="number"
              min="1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300">{t.height}</label>
            <input
              type="number"
              min="30"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-300">{t.activity}</label>
            <select
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
            >
              <option value="1.2">{t.actSedentary}</option>
              <option value="1.375">{t.actLight}</option>
              <option value="1.55">{t.actModerate}</option>
              <option value="1.725">{t.actActive}</option>
            </select>
          </div>
        </div>

        {result && (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.bmrLabel}</div>
              <div className="mt-2 text-2xl font-bold text-white">{fmt(result.bmr)}</div>
              <div className="mt-1 text-xs text-slate-500">{t.kcal}</div>
            </div>
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
              <div className="text-xs font-medium text-emerald-300">{t.maintainLabel}</div>
              <div className="mt-2 text-2xl font-extrabold text-white">{fmt(result.maintenance)}</div>
              <div className="mt-1 text-xs text-emerald-300/80">{t.kcal}</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.lossLabel}</div>
              <div className="mt-2 text-2xl font-bold text-amber-300">{fmt(result.loss)}</div>
              <div className="mt-1 text-xs text-slate-500">{t.kcal}</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.gainLabel}</div>
              <div className="mt-2 text-2xl font-bold text-emerald-400">{fmt(result.gain)}</div>
              <div className="mt-1 text-xs text-slate-500">{t.kcal}</div>
            </div>
          </div>
        )}

        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setGender("male");
              setAge("25");
              setWeight("65");
              setHeight("170");
              setActivity("1.55");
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