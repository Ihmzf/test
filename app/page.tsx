export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center gap-6 px-6 py-16 sm:px-12">
      <h1 className="text-5xl leading-tight font-normal tracking-tight text-balance sm:text-6xl">
        Lithio playground
      </h1>
      <p className="max-w-lg text-lg leading-relaxed text-foreground/65 text-pretty">
        A small app for trying changes, reviewing pull requests, and testing merges.
      </p>
      <p className="text-sm leading-relaxed text-foreground/65">
        Start by editing <code className="rounded bg-foreground/5 px-2 py-1 text-foreground">app/page.tsx</code>.
      </p>
    </main>
  );
}
