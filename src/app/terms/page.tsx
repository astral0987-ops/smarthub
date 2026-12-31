import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-slate-200">
      <Link href="/" className="text-sm text-emerald-400 hover:underline">
        ← Home / হোম
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-white">Terms of Use</h1>
      <p className="mt-4 leading-relaxed text-slate-300">
        All calculators, currency reference rates, and utilities on SmartHub are provided for
        informational purposes. Always verify financial, tax, or official exchange rates before
        making decisions.
      </p>
    </main>
  );
}