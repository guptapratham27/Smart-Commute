export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center gap-8 px-6 py-16">
      <section className="space-y-4">
        <p className="inline-block rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700">
          Smart Commute Assistant
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
          Smarter routes. Better commute decisions.
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600">
          This starter includes Next.js 14 App Router, Tailwind, Supabase client
          wiring, auth placeholder routes, and a PWA-ready foundation.
        </p>
      </section>
      <section className="flex flex-wrap gap-3">
        <a
          href="/login"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Go to Login
        </a>
        <a
          href="/signup"
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-900"
        >
          Go to Signup
        </a>
      </section>
    </main>
  );
}
