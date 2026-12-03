export default function Home() {
  return (
    <main className="page-background flex min-h-screen items-center justify-center px-6 py-12">
      <section className="w-full max-w-md rounded-xl border border-slate-700/80 bg-slate-950/80 px-8 py-10 text-center shadow-2xl shadow-black/40 backdrop-blur-sm sm:px-12">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-teal-300">
          Next.js starter
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
          Start building.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-slate-300">
          A simple foundation with TypeScript, Tailwind CSS, Vitest, and Docker.
        </p>
      </section>
    </main>
  );
}
