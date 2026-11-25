const features = [
  {
    title: "Try changes safely",
    description:
      "Spin up a branch, make an edit, and see it live before anything reaches your main line.",
    icon: (
      <path d="M12 3v3m0 12v3M3 12h3m12 0h3m-2.6-6.4-2.1 2.1M7.7 16.3l-2.1 2.1m0-12.8 2.1 2.1m8.6 8.6 2.1 2.1" />
    ),
  },
  {
    title: "Review with confidence",
    description:
      "Open pull requests with a clean diff and a clear status, so reviewers always know what changed.",
    icon: (
      <path d="M7 4v16m0 0a2 2 0 1 0 0-.01M17 8a2 2 0 1 0 0-.01M7 8h6a4 4 0 0 1 4 4v0" />
    ),
  },
  {
    title: "Automated checks",
    description:
      "Lint, typecheck and build run on every pull request and push, so broken code is caught early.",
    icon: (
      <path d="m5 12.5 4.2 4.2L19 7" />
    ),
  },
  {
    title: "Merge with a click",
    description:
      "When checks pass, merge into main and move on. No setup, no secrets, no external services.",
    icon: (
      <path d="M12 19V5m0 0-5 5m5-5 5 5" />
    ),
  },
];

const steps = [
  {
    number: "01",
    title: "Create a branch",
    description: "Start a branch in Lithio for the change you want to try.",
  },
  {
    number: "02",
    title: "Make your edit",
    description: "Update app/page.tsx or any file and preview it locally.",
  },
  {
    number: "03",
    title: "Open a pull request",
    description: "Wait for CI to run lint, typecheck and build on your change.",
  },
  {
    number: "04",
    title: "Merge to main",
    description: "Once green, merge and watch the change go live.",
  },
];

const showcase = [
  { caption: "Placeholder caption one" },
  { caption: "Placeholder caption two" },
  { caption: "Placeholder caption three" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <header className="bg-neutral-900 text-white">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-6 py-2.5 text-center text-sm sm:px-10">
          <span className="rounded-full bg-sky-500/20 px-2 py-0.5 text-xs font-medium text-sky-200">New</span>
          <p className="text-neutral-200">Lithio is now open for trying changes and testing merges.</p>
          <a href="#get-started" className="font-medium text-white underline underline-offset-4 transition hover:text-sky-200">
            Get started
          </a>
        </div>
      </header>
      <header className="sticky top-0 z-50 border-b border-neutral-100 bg-white/80 backdrop-blur-md">
        <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 sm:px-10">
          <a href="#top" className="flex items-center gap-2 text-base font-semibold tracking-tight">
            <span className="flex size-7 items-center justify-center rounded-lg bg-neutral-900 text-sm font-bold text-white">
              L
            </span>
            Lithio
          </a>
          <div className="hidden items-center gap-8 text-sm text-neutral-600 md:flex">
            <a href="#features" className="transition hover:text-neutral-900">Features</a>
            <a href="#how-it-works" className="transition hover:text-neutral-900">How it works</a>
            <a href="#faq" className="transition hover:text-neutral-900">FAQ</a>
          </div>
          <a
            href="#get-started"
            className="rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700"
          >
            Get started
          </a>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-40 -z-0 mx-auto h-96 max-w-3xl rounded-full bg-gradient-to-b from-sky-100/70 to-transparent blur-3xl"
          />
          <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-6 pt-24 pb-20 text-center sm:px-10 sm:pt-32">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-600 shadow-sm">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Built for trying changes and testing merges
            </span>
            <h1 className="text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-7xl">
              Ship changes with
              <span className="text-neutral-400"> confidence.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600 text-pretty sm:text-xl">
              Lithio is a small, friendly playground for trying changes, reviewing pull requests,
              and testing merges from start to finish.
            </p>
            <div id="get-started" className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
              <a
                href="#how-it-works"
                className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-neutral-900/10 transition hover:bg-neutral-700"
              >
                See how it works
              </a>
              <a
                href="#features"
                className="rounded-full border border-neutral-200 px-6 py-3 text-sm font-medium text-neutral-800 transition hover:border-neutral-300 hover:bg-neutral-50"
              >
                Explore features
              </a>
            </div>

            {/* Preview card */}
            <div className="mt-16 w-full max-w-3xl rounded-2xl border border-neutral-200 bg-white p-2 shadow-2xl shadow-neutral-900/10">
              <div className="rounded-xl bg-neutral-50 p-6 text-left">
                <div className="mb-4 flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-neutral-300" />
                  <span className="size-2.5 rounded-full bg-neutral-300" />
                  <span className="size-2.5 rounded-full bg-neutral-300" />
                </div>
                <div className="space-y-3 font-mono text-sm">
                  <div className="flex items-center justify-between rounded-lg bg-white px-4 py-3 shadow-sm">
                    <span className="text-neutral-700">feat/new-hero</span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                      Checks passed
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white px-4 py-3 shadow-sm">
                    <span className="text-neutral-700">lint · typecheck · build</span>
                    <span className="text-xs text-neutral-400">42s</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-neutral-900 px-4 py-3 text-white shadow-sm">
                    <span>Merged into main</span>
                    <span className="text-xs text-neutral-400">just now</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Logos / trust strip */}
        <section className="border-y border-neutral-100 bg-neutral-50/60">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 px-6 py-10 text-center sm:grid-cols-4 sm:px-10">
            {[
              ["Next.js 16", "App Router"],
              ["React 19", "Server-ready"],
              ["Tailwind v4", "Styled utilities"],
              ["GitHub Actions", "CI on every PR"],
            ].map(([title, sub]) => (
              <div key={title}>
                <p className="text-sm font-semibold text-neutral-800">{title}</p>
                <p className="mt-1 text-xs text-neutral-500">{sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-24 sm:px-10 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wider text-sky-600 uppercase">Features</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Everything you need to test a change
            </h2>
            <p className="mt-4 text-lg text-neutral-600 text-pretty">
              A focused workflow with the essentials and nothing you do not need.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-neutral-200 bg-white p-8 transition hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-xl hover:shadow-neutral-900/5"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-neutral-900 text-white">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {feature.icon}
                  </svg>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-neutral-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-20 bg-neutral-50/70 py-24 sm:py-32">
          <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold tracking-wider text-sky-600 uppercase">How it works</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                From idea to merged in four steps
              </h2>
            </div>
            <ol className="mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
              {steps.map((step) => (
                <li key={step.number} className="relative">
                  <span className="text-4xl font-semibold tracking-tight text-neutral-200">{step.number}</span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-neutral-600">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Quote */}
        <section className="mx-auto w-full max-w-4xl px-6 py-24 text-center sm:px-10 sm:py-32">
          <svg viewBox="0 0 24 24" className="mx-auto size-8 text-neutral-300" fill="currentColor" aria-hidden>
            <path d="M9.5 6C6 7 4 9.5 4 13v5h6v-6H7c0-2 1-3.5 3-4.2L9.5 6Zm10 0c-3.5 1-5.5 3.5-5.5 7v5h6v-6h-3c0-2 1-3.5 3-4.2L19.5 6Z" />
          </svg>
          <blockquote className="mt-6 text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
            A place to break things on purpose, learn from every pull request, and merge with
            the confidence that the checks have your back.
          </blockquote>
          <p className="mt-6 text-sm text-neutral-500">The Lithio team</p>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 border-t border-neutral-100 bg-neutral-50/70 py-24 sm:py-32">
          <div className="mx-auto w-full max-w-3xl px-6 sm:px-10">
            <div className="text-center">
              <p className="text-sm font-semibold tracking-wider text-sky-600 uppercase">FAQ</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Questions, answered
              </h2>
            </div>
            <div className="mt-12 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
              {[
                {
                  q: "Do I need any setup?",
                  a: "No. Run npm ci and npm run dev, then open localhost:3000. No environment variables or external services are needed.",
                },
                {
                  q: "What checks run on pull requests?",
                  a: "GitHub Actions runs lint, typecheck and build on every pull request and on pushes to main.",
                },
                {
                  q: "Is this safe for experiments?",
                  a: "Yes. This is a disposable app. Branches are cheap, and nothing you try is locked in.",
                },
              ].map((item) => (
                <details key={item.q} className="group p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                    {item.q}
                    <span className="text-neutral-400 transition group-open:rotate-45 text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-4 leading-relaxed text-neutral-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto w-full max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
          <div className="relative overflow-hidden rounded-3xl bg-neutral-900 px-8 py-16 text-center text-white sm:px-16">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 left-1/2 size-80 -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl"
            />
            <h2 className="relative text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
              Ready to try your first change?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-neutral-300 text-pretty">
              Create a branch, open a pull request, and merge once the checks are green.
            </p>
            <div className="relative mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#top"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-900 transition hover:bg-neutral-100"
              >
                Back to top
              </a>
              <a
                href="#how-it-works"
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Read the steps
              </a>
            </div>
          </div>
        </section>
        {/* Showcase */}
        <section className="mx-auto w-full max-w-6xl px-6 pb-24 sm:px-10 sm:pb-32">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wider text-sky-600 uppercase">Showcase</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Section title
            </h2>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {showcase.map((item) => (
              <figure key={item.caption} className="flex flex-col">
                <div className="aspect-square w-full rounded-2xl bg-neutral-200/70" aria-hidden />
                <figcaption className="mt-4 text-center text-sm text-neutral-500">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-100">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-neutral-500 sm:flex-row sm:px-10">
          <p>© {new Date().getFullYear()} Lithio. A disposable playground.</p>
          <div className="flex gap-6">
            <a href="#features" className="transition hover:text-neutral-900">Features</a>
            <a href="#how-it-works" className="transition hover:text-neutral-900">How it works</a>
            <a href="#faq" className="transition hover:text-neutral-900">FAQ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
