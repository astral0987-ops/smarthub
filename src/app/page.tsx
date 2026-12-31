"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type ToolItem = {
  slug: string;
  en: string;
  bn: string;
  categoryEn: string;
  categoryBn: string;
  descEn: string;
  descBn: string;
};

const TOOLS: ToolItem[] = [
  { slug: "word-counter", en: "Word Counter", bn: "শব্দ গণনা", categoryEn: "Daily Utilities", categoryBn: "দৈনন্দিন ইউটিলিটি", descEn: "Count words, characters, and reading time.", descBn: "শব্দ, অক্ষর ও পড়ার সময় হিসাব করুন।" },
  { slug: "age-calculator", en: "Age Calculator", bn: "বয়স ক্যালকুলেটর", categoryEn: "Smart Calculators", categoryBn: "স্মার্ট ক্যালকুলেটর", descEn: "Calculate exact age in years, months, and days.", descBn: "বছর, মাস ও দিনে সঠিক বয়স বের করুন।" },
  { slug: "bmi-calculator", en: "BMI Calculator", bn: "বিএমআই ক্যালকুলেটর", categoryEn: "Smart Calculators", categoryBn: "স্মার্ট ক্যালকুলেটর", descEn: "Check Body Mass Index and health range.", descBn: "বিএমআই ও স্বাস্থ্যকর ওজনের সীমা দেখুন।" },
  { slug: "percentage-calculator", en: "Percentage Calculator", bn: "শতাংশ ক্যালকুলেটর", categoryEn: "Smart Calculators", categoryBn: "স্মার্ট ক্যালকুলেটর", descEn: "Calculate percentages, increases, and ratios.", descBn: "শতাংশ, বৃদ্ধি ও অনুপাতের হিসাব করুন।" },
  { slug: "unit-converter", en: "Unit Converter", bn: "ইউনিট কনভার্টার", categoryEn: "Daily Utilities", categoryBn: "দৈনন্দিন ইউটিলিটি", descEn: "Convert length, weight, temperature, and speed.", descBn: "দৈর্ঘ্য, ওজন, তাপমাত্রা ও গতি রূপান্তর করুন।" },
  { slug: "qr-code-generator", en: "QR Code Generator", bn: "কিউআর কোড জেনারেটর", categoryEn: "Daily Utilities", categoryBn: "দৈনন্দিন ইউটিলিটি", descEn: "Generate instant QR codes for links and text.", descBn: "লিংক ও টেক্সটের জন্য কিউআর কোড তৈরি করুন।" },
  { slug: "emi-calculator", en: "Loan / EMI Calculator", bn: "লোন / ইএমআই ক্যালকুলেটর", categoryEn: "Currency & Finance", categoryBn: "কারেন্সি ও ফাইন্যান্স", descEn: "Estimate monthly EMI, interest, and total payable.", descBn: "মাসিক কিস্তি, সুদ ও মোট পরিশোধ হিসাব করুন।" },
  { slug: "json-formatter", en: "JSON Formatter & Validator", bn: "জেসন ফরম্যাটার ও ভ্যালিডেটর", categoryEn: "Developer Tools", categoryBn: "ডেভেলপার টুলস", descEn: "Format, minify, and validate JSON data.", descBn: "জেসন ডেটা সুন্দরভাবে সাজান ও যাচাই করুন।" },
  { slug: "base64-converter", en: "Base64 Encoder & Decoder", bn: "বেস৬৪ এনকোডার ও ডিকোডার", categoryEn: "Developer Tools", categoryBn: "ডেভেলপার টুলস", descEn: "Encode and decode Base64 strings quickly.", descBn: "সহজে বেস৬৪ এনকোড ও ডিকোড করুন।" },
  { slug: "text-case-converter", en: "Text Case & Slug Converter", bn: "টেক্সট কেস ও স্লাগ কনভার্টার", categoryEn: "Daily Utilities", categoryBn: "দৈনন্দিন ইউটিলিটি", descEn: "Convert UPPERCASE, lowercase, Title Case, and slugs.", descBn: "বড়/ছোট হাতের অক্ষর ও ইউআরএল স্লাগ তৈরি করুন।" },
  { slug: "tip-calculator", en: "Tip & Split Bill Calculator", bn: "টিপ ও বিল ভাগ ক্যালকুলেটর", categoryEn: "Currency & Finance", categoryBn: "কারেন্সি ও ফাইন্যান্স", descEn: "Split restaurant bills and tips fairly.", descBn: "বিল ও টিপ সমানভাবে ভাগ করার হিসাব করুন।" },
  { slug: "discount-calculator", en: "Discount Calculator", bn: "ডিসকাউন্ট ক্যালকুলেটর", categoryEn: "Currency & Finance", categoryBn: "কারেন্সি ও ফাইন্যান্স", descEn: "Find final price and savings after discount.", descBn: "ছাড়ের পর আসল দাম ও সাশ্রয় বের করুন।" },
  { slug: "compound-interest-calculator", en: "Compound Interest Calculator", bn: "চক্রবৃদ্ধি সুদ ক্যালকুলেটর", categoryEn: "Currency & Finance", categoryBn: "কারেন্সি ও ফাইন্যান্স", descEn: "Project compound growth over time.", descBn: "সময়ের সাথে চক্রবৃদ্ধি বৃদ্ধির হিসাব করুন।" },
  { slug: "color-converter", en: "Color Picker & Converter", bn: "কালার পিকার ও কনভার্টার", categoryEn: "Developer Tools", categoryBn: "ডেভেলপার টুলস", descEn: "Convert between HEX, RGB, and HSL colors.", descBn: "হেক্স, আরজিবি ও এইচএসএল কালার রূপান্তর করুন।" },
  { slug: "uuid-generator", en: "UUID Generator", bn: "ইউইউআইডি জেনারেটর", categoryEn: "Developer Tools", categoryBn: "ডেভেলপার টুলস", descEn: "Generate unique UUID v4 identifiers.", descBn: "ইউনিক ইউইউআইডি কোড তৈরি করুন।" },
  { slug: "calorie-calculator", en: "BMR & Daily Calorie Calculator", bn: "বিএমআর ও ক্যালোরি ক্যালকুলেটর", categoryEn: "Smart Calculators", categoryBn: "স্মার্ট ক্যালকুলেটর", descEn: "Estimate BMR and daily calorie needs.", descBn: "দৈনিক প্রয়োজনীয় ক্যালোরি ও বিএমআর জানুন।" },
  { slug: "date-difference", en: "Date Difference & Days Calculator", bn: "তারিখের পার্থক্য ক্যালকুলেটর", categoryEn: "Smart Calculators", categoryBn: "স্মার্ট ক্যালকুলেটর", descEn: "Calculate exact days between two dates.", descBn: "দুটি তারিখের মাঝের দিনের হিসাব করুন।" },
  { slug: "salary-calculator", en: "Salary & Take-Home Calculator", bn: "বেতন ও টেক-হোম ক্যালকুলেটর", categoryEn: "Currency & Finance", categoryBn: "কারেন্সি ও ফাইন্যান্স", descEn: "Estimate net take-home salary and deductions.", descBn: "কাটছাঁটের পর হাতে পাওয়া বেতন হিসাব করুন।" },
  { slug: "cgpa-calculator", en: "GPA & CGPA Calculator", bn: "জিপিএ ও সিজিপিএ ক্যালকুলেটর", categoryEn: "Education & Quiz", categoryBn: "শিক্ষা ও কুইজ", descEn: "Calculate semester GPA and cumulative CGPA.", descBn: "সেমিস্টার জিপিএ ও সিজিপিএ হিসাব করুন।" },
  { slug: "currency-converter", en: "Currency Converter", bn: "কারেন্সি কনভার্টার", categoryEn: "Currency & Finance", categoryBn: "কারেন্সি ও ফাইন্যান্স", descEn: "195+ countries, flags, A–Z sort, and custom rates.", descBn: "১৯৫+ দেশ, ফ্ল্যাগ, ক–ঁ/A–Z সর্ট ও কাস্টম রেট।" },
];

export default function HomePage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [query, setQuery] = useState("");

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS;
    return TOOLS.filter(
      (t) =>
        t.en.toLowerCase().includes(q) ||
        t.bn.toLowerCase().includes(q) ||
        t.categoryEn.toLowerCase().includes(q) ||
        t.categoryBn.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
        <div>
          <h1 className="text-2xl font-bold text-white">SmartHub</h1>
          <p className="text-sm text-emerald-400">Everything You Need, All in One Place.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setLang("bn")}
            className={`rounded-lg px-3 py-1.5 text-sm ${lang === "bn" ? "bg-emerald-500 text-slate-950 font-semibold" : "bg-slate-800 text-slate-200"}`}
          >
            বাংলা
          </button>
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`rounded-lg px-3 py-1.5 text-sm ${lang === "en" ? "bg-emerald-500 text-slate-950 font-semibold" : "bg-slate-800 text-slate-200"}`}
          >
            English
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === "bn" ? "টুল খুঁজুন (যেমন: কারেন্সি, বয়স, শব্দ)..." : "Search tools (e.g. currency, age, word)..."}
          className="mb-8 w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-emerald-400"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition hover:border-emerald-400"
            >
              <span className="inline-block rounded-md bg-slate-800 px-2.5 py-1 text-xs text-emerald-300">
                {lang === "bn" ? tool.categoryBn : tool.categoryEn}
              </span>
              <h2 className="mt-3 text-lg font-semibold text-white">
                {lang === "bn" ? tool.bn : tool.en}
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                {lang === "bn" ? tool.descBn : tool.descEn}
              </p>
            </Link>
          ))}
        </div>
      </main>

      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-400">
        <div className="flex flex-wrap justify-center gap-6">
          <Link href="/about" className="hover:text-emerald-400">About</Link>
          <Link href="/privacy-policy" className="hover:text-emerald-400">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-emerald-400">Terms</Link>
          <Link href="/contact" className="hover:text-emerald-400">Contact</Link>
        </div>
      </footer>
    </div>
  );
}