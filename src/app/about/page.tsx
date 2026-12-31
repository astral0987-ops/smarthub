import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-slate-200">
      <Link href="/" className="text-sm text-emerald-400 hover:underline">
        ← Home / হোম
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-white">About SmartHub</h1>
      <p className="mt-4 leading-relaxed text-slate-300">
        SmartHub is a bilingual (Bangla & English) collection of everyday calculators,
        converters, generators, and developer tools—built for speed, privacy, and zero sign-up.
      </p>
    </main>
  );
}