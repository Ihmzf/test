const features = [
  {
    title: "Try changes fast",
    body: "Edit a file, see it live, and keep iterating without leaving the browser.",
  },
  {
    title: "Review with confidence",
    body: "Pull requests arrive with a clean preview so every change is easy to check.",
  },
  {
    title: "Test merges safely",
    body: "Exercise a merge in isolation before it ever reaches your main branch.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <span className="text-lg font-semibold tracking-tight">Lithio</span>
        <nav className="flex items-center gap-6 text-sm text-neutral-500">
          <a href="#features" className="transition hover:text-neutral-900">Features</a>
          <a href="#start" className="rounded-full bg-neutral-900 px-4 py-2 font-medium text-white transition hover:bg-neutral-700">
            Get started
          </a>
        </nav>
      </header>

      <main className="flex flex-1 flex-col">
        <section className="mx-auto flex w-full max-w-3xl flex-col items-center px-6 pt-20 pb-24 text-center sm:pt-28">
          <span className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-500">
            Playground for changes and merges
          </span>
          <h1 className="mt-6 text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-7xl">
            Ship changes with clarity.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-500 text-pretty">
            A small, focused app for trying changes, reviewing pull requests, and testing merges before they matter.
          </p>
          <div id="start" className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#features" className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-700">
              Explore features
            </a>
            <a href="#features" className="rounded-full border border-neutral-200 px-6 py-3 text-sm font-medium text-neutral-800 transition hover:border-neutral-400">
              Learn more
            </a>
          </div>
          <p className="mt-10 text-sm text-neutral-400">
            Start by editing <code className="rounded bg-neutral-100 px-2 py-1 text-neutral-700">app/page.tsx</code>.
          </p>
        </section>

        <section id="features" className="border-t border-neutral-100 bg-neutral-50/60">
          <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-20 sm:grid-cols-3 sm:px-10">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
                <h2 className="text-lg font-semibold tracking-tight">{f.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-500">{f.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-100">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-neutral-400 sm:flex-row sm:px-10">
          <span>Lithio playground</span>
          <span>Built with Next.js</span>
        </div>
      </footer>
    </div>
  );
}
