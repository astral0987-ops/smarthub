import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-slate-200">
      <Link href="/" className="text-sm text-emerald-400 hover:underline">
        ← Home / হোম
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-white">Contact SmartHub</h1>
      <p className="mt-4 leading-relaxed text-slate-300">
        Reach out at <span className="font-mono text-emerald-400">support@smarthub.example</span>.
      </p>
    </main>
  );
}