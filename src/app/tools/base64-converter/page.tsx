"use client";

import React, { useState } from "react";
import Link from "next/link";

function encodeBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decodeBase64Utf8(base64: string): string {
  const binary = atob(base64.trim());
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export default function Base64ConverterPage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleEncode = () => {
    try {
      setError("");
      setOutput(encodeBase64Utf8(input));
    } catch {
      setError(
        lang === "bn"
          ? "এনকোড করতে সমস্যা হয়েছে।"
          : "Failed to encode input text."
      );
    }
  };

  const handleDecode = () => {
    try {
      setError("");
      setOutput(decodeBase64Utf8(input));
    } catch {
      setError(
        lang === "bn"
          ? "সঠিক Base64 স্ট্রিং দিন।"
          : "Invalid Base64 string."
      );
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const t = {
    back: lang === "bn" ? "← হোমপেজে ফিরুন" : "← Back to Home",
    title:
      lang === "bn"
        ? "বেস৬৪ এনকোডার ও ডিকোডার (Base64 Converter)"
        : "Base64 Encoder & Decoder",
    subtitle:
      lang === "bn"
        ? "বাংলা বা ইংরেজি টেক্সট সহজেই Base64-এ রূপান্তর করুন অথবা ডিকোড করুন।"
        : "Encode or decode Bangla and English text to/from Base64 in your browser.",
    inputPlaceholder:
      lang === "bn"
        ? "এখানে টেক্সট বা Base64 লিখুন..."
        : "Enter plain text or Base64 here...",
    outputPlaceholder:
      lang === "bn" ? "ফলাফল এখানে দেখাবে..." : "Result will appear here...",
    encode: lang === "bn" ? "এনকোড (Encode)" : "Encode",
    decode: lang === "bn" ? "ডিকোড (Decode)" : "Decode",
    swap: lang === "bn" ? "আউটপুট ইনপুটে নিন" : "Use Output as Input",
    copy: lang === "bn" ? "কপি করুন" : "Copy Output",
    copied: lang === "bn" ? "কপি হয়েছে!" : "Copied!",
    clear: lang === "bn" ? "মুছে ফেলুন" : "Clear",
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

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.inputPlaceholder}
            rows={9}
            className="w-full rounded-2xl border border-slate-800 bg-slate-900/80 p-4 font-mono text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
          />
          <textarea
            value={output}
            readOnly
            placeholder={t.outputPlaceholder}
            rows={9}
            className="w-full rounded-2xl border border-slate-800 bg-slate-950 p-4 font-mono text-sm text-emerald-300 placeholder-slate-600 outline-none"
          />
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            ✕ {error}
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleEncode}
            className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            {t.encode}
          </button>
          <button
            type="button"
            onClick={handleDecode}
            className="rounded-xl border border-emerald-500/50 bg-emerald-500/10 px-5 py-2.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/20"
          >
            {t.decode}
          </button>
          <button
            type="button"
            onClick={() => {
              setInput(output);
              setError("");
            }}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
          >
            {t.swap}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
          >
            {copied ? t.copied : t.copy}
          </button>
          <button
            type="button"
            onClick={() => {
              setInput("");
              setOutput("");
              setError("");
            }}
            className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-900"
          >
            {t.clear}
          </button>
        </div>
      </main>
    </div>
  );
}