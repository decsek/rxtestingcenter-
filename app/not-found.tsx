import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-24">
      <p className="text-sm font-semibold tracking-wide text-ink/50">404</p>
      <h1 className="mt-2 text-3xl">Page not found</h1>
      <p className="mt-4 max-w-md text-ink/80">
        The page you are looking for does not exist or has moved.
      </p>
      <p className="mt-8">
        <Link
          href="/"
          className="inline-block border border-navy/25 px-5 py-2.5 font-semibold text-navy transition hover:-translate-y-0.5 hover:shadow-sm"
        >
          Back to home
        </Link>
      </p>
    </div>
  );
}
