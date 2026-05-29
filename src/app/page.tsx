import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-800 px-6 py-14 text-white sm:px-12">
        <p className="text-sm font-medium uppercase tracking-wide text-indigo-200">
          AI-powered recommendations
        </p>
        <h1 className="mt-2 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
          Stop guessing. Find the right car for your budget and lifestyle.
        </h1>
        <p className="mt-4 max-w-xl text-indigo-100">
          CarMatch scores real cars on budget, fuel type, seating, mileage, safety, and what
          matters most to you — then helps you compare and shortlist.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/find"
            className="rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50"
          >
            Find My Car
          </Link>
          <Link
            href="/cars"
            className="rounded-lg border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10"
          >
            Browse all cars
          </Link>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        {[
          {
            title: "Smart questionnaire",
            desc: "Answer a few questions about budget, fuel, seats, and priorities.",
            href: "/find",
          },
          {
            title: "Compare side-by-side",
            desc: "Pick 2–3 cars and compare specs, safety, and features.",
            href: "/compare",
          },
          {
            title: "Save your shortlist",
            desc: "Keep favorites synced to your session — no login required.",
            href: "/shortlist",
          },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
          >
            <h2 className="font-semibold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
            <span className="mt-4 inline-block text-sm font-medium text-indigo-600">
              Get started →
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
