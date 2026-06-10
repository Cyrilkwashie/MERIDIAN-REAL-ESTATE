"use client";

import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";

export default function HomeIntro() {
  return (
    <section className="py-section">
      <div className="mx-auto max-w-grid px-gutter">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-gutter">
          <Reveal className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.25em] text-ink/40">
              Current Collection
            </p>
            <h2 className="mt-6 font-display text-section-title text-balance">
              A considered portfolio across the country
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" index={1}>
            <p className="text-lg leading-relaxed text-ink/70">
              Each property in our collection is presented individually — with
              the photography, narrative, and discretion it deserves. No mass
              marketing. No open-house spectacle.
            </p>
            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:gap-12">
              <TextLink href="/listings">View All Listings</TextLink>
              <TextLink href="/sell">Sell with Meridian</TextLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
