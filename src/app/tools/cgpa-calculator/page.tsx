"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type Course = {
  id: number;
  name: string;
  credit: string;
  gradePoint: string;
};

const INITIAL_COURSES: Course[] = [
  { id: 1, name: "Course 1", credit: "3", gradePoint: "3.75" },
  { id: 2, name: "Course 2", credit: "3", gradePoint: "3.50" },
  { id: 3, name: "Course 3", credit: "1.5", gradePoint: "4.00" },
];

export default function CgpaCalculatorPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [scale, setScale] = useState<"4" | "5">("4");
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);

  const result = useMemo(() => {
    let totalCredits = 0;
    let totalPoints = 0;

    for (const c of courses) {
      const cr = parseFloat(c.credit);
      const gp = parseFloat(c.gradePoint);
      if (!isNaN(cr) && cr > 0 && !isNaN(gp) && gp >= 0) {
        totalCredits += cr;
        totalPoints += cr * gp;
      }
    }

    if (totalCredits === 0) return null;

    return {
      cgpa: totalPoints / totalCredits,
      totalCredits,
      totalPoints,
    };
  }, [courses]);

  const updateCourse = (id: number, field: keyof Course, value: string) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const addCourse = () => {
    setCourses((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: `Course ${prev.length + 1}`,
        credit: "3",
        gradePoint: scale === "5" ? "4.00" : "3.50",
      },
    ]);
  };

  const removeCourse = (id: number) => {
    if (courses.length <= 1) return;
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const fmt = (val: number, digits = 2) =>
    val.toLocaleString(lang === "bn" ? "bn-BD" : "en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "GPA ও CGPA ক্যালকুলেটর"
        : "GPA & CGPA Calculator",
    subtitle:
      lang === "bn"
        ? "কোর্সের ক্রেডিট ও গ্রেড পয়েন্ট দিয়ে ৪.০০ বা ৫.০০ স্কেলে সহজেই GPA/CGPA বের করুন।"
        : "Calculate your GPA/CGPA on a 4.00 or 5.00 scale using course credits and grade points.",
    scaleLabel: lang === "bn" ? "গ্রেডিং স্কেল" : "Grading Scale",
    course: lang === "bn" ? "কোর্সের নাম" : "Course Name",
    credit: lang === "bn" ? "ক্রেডিট" : "Credit",
    grade: lang === "bn" ? "গ্রেড পয়েন্ট" : "Grade Point",
    add: lang === "bn" ? "+ নতুন কোর্স যোগ করুন" : "+ Add Course",
    reset: lang === "bn" ? "রিসেট" : "Reset",
    cgpaLabel: lang === "bn" ? "আপনার CGPA / GPA" : "Your CGPA / GPA",
    totalCredits: lang === "bn" ? "মোট ক্রেডিট" : "Total Credits",
    totalPoints: lang === "bn" ? "মোট গ্রেড পয়েন্ট" : "Total Points",
    remove: lang === "bn" ? "মুছুন" : "Remove",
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

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-slate-300">{t.scaleLabel}:</span>
          <button
            type="button"
            onClick={() => setScale("4")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              scale === "4"
                ? "bg-emerald-500 text-slate-950"
                : "border border-slate-700 text-slate-300 hover:bg-slate-900"
            }`}
          >
            4.00
          </button>
          <button
            type="button"
            onClick={() => setScale("5")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              scale === "5"
                ? "bg-emerald-500 text-slate-950"
                : "border border-slate-700 text-slate-300 hover:bg-slate-900"
            }`}
          >
            5.00
          </button>
        </div>

        <div className="mt-5 space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          {courses.map((item) => (
            <div
              key={item.id}
              className="grid gap-3 sm:grid-cols-[1fr_110px_130px_auto] sm:items-end"
            >
              <div>
                <label className="block text-xs font-medium text-slate-400">{t.course}</label>
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => updateCourse(item.id, "name", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400">{t.credit}</label>
                <input
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={item.credit}
                  onChange={(e) => updateCourse(item.id, "credit", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400">{t.grade}</label>
                <input
                  type="number"
                  min="0"
                  max={scale}
                  step="0.01"
                  value={item.gradePoint}
                  onChange={(e) => updateCourse(item.id, "gradePoint", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                />
              </div>
              <button
                type="button"
                onClick={() => removeCourse(item.id)}
                disabled={courses.length <= 1}
                className="rounded-xl border border-slate-700 px-3.5 py-2.5 text-xs font-medium text-slate-300 transition hover:bg-slate-800 disabled:opacity-40"
              >
                {t.remove}
              </button>
            </div>
          ))}

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={addCourse}
              className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              {t.add}
            </button>
            <button
              type="button"
              onClick={() => setCourses(INITIAL_COURSES)}
              className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-900"
            >
              {t.reset}
            </button>
          </div>
        </div>

        {result && (
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
              <div className="text-xs font-medium text-emerald-300">{t.cgpaLabel}</div>
              <div className="mt-2 text-3xl font-extrabold text-white">
                {fmt(result.cgpa, 2)} / {scale}.00
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.totalCredits}</div>
              <div className="mt-2 text-2xl font-bold text-white">
                {fmt(result.totalCredits, 1)}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-center">
              <div className="text-xs font-medium text-slate-400">{t.totalPoints}</div>
              <div className="mt-2 text-2xl font-bold text-emerald-400">
                {fmt(result.totalPoints, 2)}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}