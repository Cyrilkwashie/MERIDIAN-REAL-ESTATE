import Link from "next/link";

export default function ListingNotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-start justify-center px-gutter pt-32 pb-section">
      <div className="mx-auto w-full max-w-grid">
        <p className="text-xs uppercase tracking-[0.25em] text-ink/40">
          Not Found
        </p>
        <h1 className="mt-6 font-display text-section-title">
          This property is no longer listed
        </h1>
        <p className="mt-6 max-w-md text-ink/60">
          The address may have changed, or the home has moved to private sale.
        </p>
        <Link
          href="/listings"
          className="mt-10 inline-block text-sm tracking-wide underline decoration-accent underline-offset-4"
        >
          Return to collection →
        </Link>
      </div>
    </section>
  );
}
