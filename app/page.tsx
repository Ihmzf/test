const features = [
  {
    title: "Try changes fast",
    body: "Edit a single file and see the result instantly while you build.",
  },
  {
    title: "Review with confidence",
    body: "Open pull requests, wait for checks, and see exactly what will ship.",
  },
  {
    title: "Merge without surprises",
    body: "Every merge is tested against the same pipeline before it reaches main.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-12">
        <span className="text-lg font-semibold tracking-tight">Lithio</span>
        <nav className="flex items-center gap-6 text-sm text-neutral-600">
          <a href="#features" className="hover:text-neutral-900">Features</a>
          <a href="#start" className="hover:text-neutral-900">Get started</a>
        </nav>
      </header>

      <main>
        <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 px-6 pt-24 pb-28 text-center sm:px-12">
          <span className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-600">
            Playground for branches, PRs and CI
          </span>
          <h1 className="text-5xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-6xl">
            Ship changes with calm, clear confidence.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-neutral-600 text-pretty">
            A simple space to try changes, review pull requests, and test merges
            from start to finish.
          </p>
          <div id="start" className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#features"
              className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-700"
            >
              Explore features
            </a>
            <a
              href="https://github.com"
              className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-900 transition hover:border-neutral-500"
            >
              View on GitHub
            </a>
          </div>
        </section>

        <section id="features" className="border-t border-neutral-100 bg-neutral-50/60">
          <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-24 sm:grid-cols-3 sm:px-12">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-neutral-200/70">
                <h2 className="text-lg font-semibold tracking-tight">{feature.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{feature.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-100">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-12">
          <span>Lithio playground</span>
          <span>Edit app/page.tsx to make it yours.</span>
        </div>
      </footer>
    </div>
  );
}
