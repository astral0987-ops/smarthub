"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type ToolItem = {
  href: string;
  nameEn: string;
  nameBn: string;
  descEn: string;
  descBn: string;
  categoryEn: string;
  categoryBn: string;
  badgeEn?: string;
  badgeBn?: string;
};

const TOOLS: ToolItem[] = [
  {
    href: "/tools/currency-converter",
    nameEn: "Currency Converter",
    nameBn: "কারেন্সি কনভার্টার",
    descEn: "195+ countries with real flags, A–Z sorting & custom rates.",
    descBn: "১৯৫+ দেশ, আসল পতাকা, A–Z সাজানো ও কাস্টম রেট।",
    categoryEn: "Currency & Finance",
    categoryBn: "কারেন্সি ও ফাইন্যান্স",
    badgeEn: "195+ Flags",
    badgeBn: "১৯৫+ পতাকা",
  },
  {
    href: "/tools/emi-calculator",
    nameEn: "Loan / EMI Calculator",
    nameBn: "লোন / EMI ক্যালকুলেটর",
    descEn: "Monthly EMI, total interest, and payoff breakdown.",
    descBn: "মাসিক কিস্তি, মোট সুদ ও পরিশোধের হিসাব।",
    categoryEn: "Currency & Finance",
    categoryBn: "কারেন্সি ও ফাইন্যান্স",
  },
  {
    href: "/tools/compound-interest-calculator",
    nameEn: "Compound Interest Calculator",
    nameBn: "চক্রবৃদ্ধি সুদ ক্যালকুলেটর",
    descEn: "Calculate investment growth over time with compounding.",
    descBn: "চক্রবৃদ্ধি হারে বিনিয়োগের ভবিষ্যৎ হিসাব।",
    categoryEn: "Currency & Finance",
    categoryBn: "কারেন্সি ও ফাইন্যান্স",
  },
  {
    href: "/tools/salary-calculator",
    nameEn: "Salary & Take-Home Calculator",
    nameBn: "বেতন ও টেক-হোম ক্যালকুলেটর",
    descEn: "Estimate net take-home pay after deductions.",
    descBn: "কর্তনের পর প্রকৃত হাতে পাওয়া বেতনের হিসাব।",
    categoryEn: "Currency & Finance",
    categoryBn: "কারেন্সি ও ফাইন্যান্স",
  },
  {
    href: "/tools/discount-calculator",
    nameEn: "Discount Calculator",
    nameBn: "ডিসকাউন্ট ক্যালকুলেটর",
    descEn: "Find final price and savings after percentage discounts.",
    descBn: "ছাড়ের পর চূড়ান্ত মূল্য ও সাশ্রয়ের হিসাব।",
    categoryEn: "Currency & Finance",
    categoryBn: "কারেন্সি ও ফাইন্যান্স",
  },
  {
    href: "/tools/tip-calculator",
    nameEn: "Tip & Split Bill Calculator",
    nameBn: "টিপ ও বিল ভাগ ক্যালকুলেটর",
    descEn: "Split restaurant bills and tips evenly among people.",
    descBn: "বিল ও টিপ সমানভাবে সবার মাঝে ভাগ করুন।",
    categoryEn: "Currency & Finance",
    categoryBn: "কারেন্সি ও ফাইন্যান্স",
  },
  {
    href: "/tools/age-calculator",
    nameEn: "Age Calculator",
    nameBn: "বয়স ক্যালকুলেটর",
    descEn: "Exact age in years, months, days & next birthday.",
    descBn: "বছর, মাস, দিন ও পরবর্তী জন্মদিনের হিসাব।",
    categoryEn: "Smart Calculators",
    categoryBn: "স্মার্ট ক্যালকুলেটর",
  },
  {
    href: "/tools/bmi-calculator",
    nameEn: "BMI Calculator",
    nameBn: "BMI ক্যালকুলেটর",
    descEn: "Check Body Mass Index and healthy weight range.",
    descBn: "উচ্চতা ও ওজন অনুযায়ী BMI যাচাই করুন।",
    categoryEn: "Smart Calculators",
    categoryBn: "স্মার্ট ক্যালকুলেটর",
  },
  {
    href: "/tools/calorie-calculator",
    nameEn: "BMR & Calorie Calculator",
    nameBn: "BMR ও ক্যালোরি ক্যালকুলেটর",
    descEn: "Daily calorie needs based on activity level.",
    descBn: "দৈনিক প্রয়োজনীয় ক্যালোরি ও BMR হিসাব।",
    categoryEn: "Smart Calculators",
    categoryBn: "স্মার্ট ক্যালকুলেটর",
  },
  {
    href: "/tools/percentage-calculator",
    nameEn: "Percentage Calculator",
    nameBn: "শতাংশ ক্যালকুলেটর",
    descEn: "Quick percentage increase, decrease, and ratio math.",
    descBn: "শতাংশ বৃদ্ধি, হ্রাস ও অনুপাতের দ্রুত হিসাব।",
    categoryEn: "Smart Calculators",
    categoryBn: "স্মার্ট ক্যালকুলেটর",
  },
  {
    href: "/tools/date-difference",
    nameEn: "Date Difference Calculator",
    nameBn: "তারিখের পার্থক্য ক্যালকুলেটর",
    descEn: "Count exact days, weeks, and months between two dates.",
    descBn: "দুটি তারিখের মাঝে দিন, সপ্তাহ ও মাসের হিসাব।",
    categoryEn: "Smart Calculators",
    categoryBn: "স্মার্ট ক্যালকুলেটর",
  },
  {
    href: "/tools/cgpa-calculator",
    nameEn: "GPA & CGPA Calculator",
    nameBn: "GPA ও CGPA ক্যালকুলেটর",
    descEn: "Calculate semester GPA and cumulative CGPA easily.",
    descBn: "সেমিস্টার GPA ও CGPA সহজে বের করুন।",
    categoryEn: "Education & Study",
    categoryBn: "শিক্ষা ও স্টাডি",
  },
  {
    href: "/tools/word-counter",
    nameEn: "Word Counter",
    nameBn: "শব্দ গণনা টুল",
    descEn: "Count words, characters, sentences, and reading time.",
    descBn: "শব্দ, অক্ষর, বাক্য ও পড়ার সময় গণনা করুন।",
    categoryEn: "Daily Utilities",
    categoryBn: "দৈনন্দিন ইউটিলিটি",
  },
  {
    href: "/tools/unit-converter",
    nameEn: "Unit Converter",
    nameBn: "ইউনিট কনভার্টার",
    descEn: "Convert length, weight, temperature, and area units.",
    descBn: "দৈর্ঘ্য, ওজন, তাপমাত্রা ও ক্ষেত্রফল রূপান্তর।",
    categoryEn: "Daily Utilities",
    categoryBn: "দৈনন্দিন ইউটিলিটি",
  },
  {
    href: "/tools/qr-code-generator",
    nameEn: "QR Code Generator",
    nameBn: "QR কোড জেনারেটর",
    descEn: "Generate instant QR codes for links, text, and Wi-Fi.",
    descBn: "লিঙ্ক, টেক্সট বা তথ্য থেকে দ্রুত QR কোড বানান।",
    categoryEn: "Generator Tools",
    categoryBn: "জেনারেটর টুলস",
  },
  {
    href: "/tools/uuid-generator",
    nameEn: "UUID Generator",
    nameBn: "UUID জেনারেটর",
    descEn: "Generate unique v4 UUID identifiers in one click.",
    descBn: "এক ক্লিকে ইউনিক UUID তৈরি করুন।",
    categoryEn: "Generator Tools",
    categoryBn: "জেনারেটর টুলস",
  },
  {
    href: "/tools/text-case-converter",
    nameEn: "Text Case & Slug Converter",
    nameBn: "টেক্সট কেস ও স্লাগ কনভার্টার",
    descEn: "Switch uppercase, lowercase, title case, and URL slugs.",
    descBn: "বড়/ছোট হাতের অক্ষর ও SEO URL স্লাগ তৈরি।",
    categoryEn: "Developer Tools",
    categoryBn: "ডেভেলপার টুলস",
  },
  {
    href: "/tools/json-formatter",
    nameEn: "JSON Formatter & Validator",
    nameBn: "JSON ফরম্যাটার ও ভ্যালিডেটর",
    descEn: "Beautify, minify, and validate JSON data cleanly.",
    descBn: "JSON কোড সুন্দরভাবে সাজান ও যাচাই করুন।",
    categoryEn: "Developer Tools",
    categoryBn: "ডেভেলপার টুলস",
  },
  {
    href: "/tools/base64-converter",
    nameEn: "Base64 Encoder & Decoder",
    nameBn: "Base64 এনকোডার ও ডিকোডার",
    descEn: "Encode and decode text to/from Base64 format.",
    descBn: "টেক্সটকে Base64-এ রূপান্তর ও ডিকোড করুন।",
    categoryEn: "Developer Tools",
    categoryBn: "ডেভেলপার টুলস",
  },
  {
    href: "/tools/color-converter",
    nameEn: "Color Picker & Converter",
    nameBn: "কালার পিকার ও কনভার্টার",
    descEn: "Convert HEX, RGB, and HSL colors with live preview.",
    descBn: "HEX, RGB ও HSL কালার কোড রূপান্তর ও প্রিভিউ।",
    categoryEn: "Developer Tools",
    categoryBn: "ডেভেলপার টুলস",
  },
];

export default function HomePage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  const categories = useMemo(() => {
    const map = new Map<string, { en: string; bn: string }>();
    for (const tool of TOOLS) {
      if (!map.has(tool.categoryEn)) {
        map.set(tool.categoryEn, { en: tool.categoryEn, bn: tool.categoryBn });
      }
    }
    return Array.from(map.entries());
  }, []);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchCat = activeCategory === "ALL" || tool.categoryEn === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        tool.nameEn.toLowerCase().includes(q) ||
        tool.nameBn.toLowerCase().includes(q) ||
        tool.descEn.toLowerCase().includes(q) ||
        tool.descBn.toLowerCase().includes(q) ||
        tool.categoryEn.toLowerCase().includes(q) ||
        tool.categoryBn.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-lg font-extrabold text-slate-950">
              S
            </span>
            <div>
              <div className="text-base font-bold text-white">SmartHub</div>
              <div className="text-xs text-slate-400">Everything You Need, All in One Place.</div>
            </div>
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

      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
          <h1 className="text-2xl font-extrabold text-white sm:text-4xl">
            {lang === "bn"
              ? `সব ২০টি টুল এক জায়গায় (${TOOLS.length} Ready Tools)`
              : `All ${TOOLS.length} Ready-to-Use Online Tools`}
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            {lang === "bn"
              ? "কোনো সাইনআপ ছাড়াই দ্রুত ব্যবহার করুন—ক্যালকুলেটর, কনভার্টার, জেনারেটর ও ডেভেলপার টুল।"
              : "Instant, free, bilingual calculators, converters, generators, and developer utilities."}
          </p>

          <div className="mt-5">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "টুলের নাম খুঁজুন (যেমন: কারেন্সি, EMI, QR, শব্দ)..."
                  : "Search tools (e.g. currency, EMI, QR, word)..."
              }
              className="w-full max-w-xl rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory("ALL")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                activeCategory === "ALL"
                  ? "bg-emerald-500 text-slate-950"
                  : "border border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500"
              }`}
            >
              {lang === "bn" ? `সব (${TOOLS.length})` : `All (${TOOLS.length})`}
            </button>

            {categories.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveCategory(key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  activeCategory === key
                    ? "bg-emerald-500 text-slate-950"
                    : "border border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500"
                }`}
              >
                {lang === "bn" ? label.bn : label.en}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-emerald-500/60 hover:bg-slate-900"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-base font-bold text-white group-hover:text-emerald-300">
                    {lang === "bn" ? tool.nameBn : tool.nameEn}
                  </h2>
                  <span className="shrink-0 rounded-md bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                    {lang === "bn" ? tool.categoryBn : tool.categoryEn}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {lang === "bn" ? tool.descBn : tool.descEn}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs font-medium text-emerald-400">
                <span>{lang === "bn" ? "টুল খুলুন →" : "Open Tool →"}</span>
                {(tool.badgeBn || tool.badgeEn) && (
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] text-emerald-300">
                    {lang === "bn" ? tool.badgeBn : tool.badgeEn}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}