"use client";

import React, { useState } from "react";
import Link from "next/link";

const SAMPLE_JSON = JSON.stringify(
  {
    app: "SmartHub",
    tagline: "Everything You Need, All in One Place.",
    languages: ["bn", "en"],
    toolsCount: 8,
  },
  null,
  2
);

export default function JsonFormatterPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [input, setInput] = useState(SAMPLE_JSON);
  const [status, setStatus] = useState<"idle" | "valid" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const handleFormat = (spaces = 2) => {
    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, spaces);
      setInput(formatted);
      setStatus("valid");
      setErrorMsg("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Invalid JSON");
    }
  };

  const handleCopy = async () => {
    if (!input) return;
    await navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "জেসন ফরম্যাটার (JSON Formatter & Validator)"
        : "JSON Formatter & Validator",
    subtitle:
      lang === "bn"
        ? "JSON ডেটা সুন্দরভাবে সাজান, মিনিফাই করুন এবং ভুল আছে কি না যাচাই করুন।"
        : "Beautify, minify, validate, and copy JSON data instantly.",
    format: lang === "bn" ? "ফরম্যাট (Beautify)" : "Format (2 Spaces)",
    minify: lang === "bn" ? "মিনিফাই (Minify)" : "Minify",
    sample: lang === "bn" ? "স্যাম্পল লোড" : "Load Sample",
    copy: lang === "bn" ? "কপি করুন" : "Copy",
    copied: lang === "bn" ? "কপি হয়েছে!" : "Copied!",
    clear: lang === "bn" ? "মুছে ফেলুন" : "Clear",
    validMsg:
      lang === "bn" ? "সঠিক JSON — কোনো ভুল পাওয়া যায়নি।" : "Valid JSON — no syntax errors found.",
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

        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => handleFormat(2)}
            className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            {t.format}
          </button>
          <button
            type="button"
            onClick={() => handleFormat(0)}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
          >
            {t.minify}
          </button>
          <button
            type="button"
            onClick={() => {
              setInput(SAMPLE_JSON);
              setStatus("idle");
              setErrorMsg("");
            }}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
          >
            {t.sample}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-xl border border-emerald-500/40 px-4 py-2.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/10"
          >
            {copied ? t.copied : t.copy}
          </button>
          <button
            type="button"
            onClick={() => {
              setInput("");
              setStatus("idle");
              setErrorMsg("");
            }}
            className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-900"
          >
            {t.clear}
          </button>
        </div>

        {status === "valid" && (
          <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            ✓ {t.validMsg}
          </div>
        )}

        {status === "error" && (
          <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            ✕ {errorMsg}
          </div>
        )}

        <div className="mt-5">
          <textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setStatus("idle");
            }}
            rows={14}
            spellCheck={false}
            className="w-full rounded-2xl border border-slate-800 bg-slate-900/80 p-4 font-mono text-sm text-emerald-200 outline-none focus:border-emerald-400"
          />
        </div>
      </main>
    </div>
  );
}