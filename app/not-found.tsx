import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.4em] text-gold">Not in the catalogue</p>
      <h1 className="text-balance font-serif text-4xl font-bold text-foreground">This volume isn&apos;t on the shelf.</h1>
      <Link
        href="/"
        className="mt-4 inline-flex min-h-11 items-center rounded border border-gold/50 px-5 font-mono text-xs uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold/10"
      >
        Back to the library
      </Link>
    </main>
  );
}
