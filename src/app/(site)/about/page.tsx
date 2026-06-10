import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "About — Meridian",
  description:
    "Meridian represents exceptional residential properties with discretion and precision.",
};

const principles = [
  {
    title: "Selectivity",
    body: "We work with a limited number of clients and properties at any given time. Attention is the product.",
  },
  {
    title: "Architecture",
    body: "We lead with the building — material, light, proportion — before market positioning or price.",
  },
  {
    title: "Discretion",
    body: "Many of our transactions never appear in public marketing. Qualified buyers, private showings, direct negotiation.",
  },
];

const offices = [
  {
    city: "New York",
    address: "415 Greenwich Street, 4th Floor",
    detail: "New York, NY 10013",
  },
  {
    city: "Los Angeles",
    address: "9040 Sunset Boulevard",
    detail: "West Hollywood, CA 90069",
  },
  {
    city: "Aspen",
    address: "525 East Cooper Avenue",
    detail: "Aspen, CO 81611",
  },
  {
    city: "Palm Beach",
    address: "340 Royal Poinciana Way",
    detail: "Palm Beach, FL 33480",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Quiet representation for exceptional homes"
        description="Founded in New York. Licensed in twelve states. We advise owners and buyers of significant residential property — without the noise of mass-market real estate."
        image={{
          src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2400&q=85",
          alt: "Classic residential architecture with mature landscaping",
        }}
      />

      <section className="py-section">
        <div className="mx-auto max-w-grid px-gutter">
          <div className="grid gap-section lg:grid-cols-3">
            {principles.map((item, i) => (
              <div key={item.title} className="border-t border-ink/10 pt-10">
                <Reveal index={i}>
                  <p className="text-xs uppercase tracking-[0.2em] text-accent">
                    {item.title}
                  </p>
                  <p className="mt-4 leading-relaxed text-ink/70">{item.body}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/5 py-section">
        <div className="mx-auto max-w-grid px-gutter">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-gutter">
            <Reveal className="editorial-image relative aspect-[4/5] lg:col-span-5">
              <Image
                src="https://images.unsplash.com/photo-1600047509807-ba8f88d28fc1?w=1200&q=85"
                alt="Interior detail with natural wood and soft daylight"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </Reveal>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal>
                <p className="text-xs uppercase tracking-[0.25em] text-ink/40">
                  Approach
                </p>
                <h2 className="mt-6 font-display text-section-title text-balance">
                  Every home has its own terms
                </h2>
              </Reveal>
              <Reveal index={1}>
                <p className="mt-8 text-lg leading-relaxed text-ink/70">
                  Meridian was established in 2008 by principals who had spent
                  two decades in architecture and development before moving into
                  brokerage. That background shapes how we work: we understand
                  construction quality, we read plans, and we know when a
                  property is genuinely exceptional versus merely expensive.
                </p>
              </Reveal>
              <Reveal index={2}>
                <p className="mt-6 leading-relaxed text-ink/60">
                  Our team includes licensed brokers, a dedicated marketing
                  director who works only on photography and narrative, and
                  transaction coordinators who manage every detail through
                  closing.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-section text-cream">
        <div className="mx-auto max-w-grid px-gutter">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-cream/40">
              Offices
            </p>
            <h2 className="mt-6 font-display text-section-title">
              Four locations
            </h2>
          </Reveal>
          <div className="mt-section grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {offices.map((office, i) => (
              <Reveal key={office.city} index={i}>
                <div className="border-t border-cream/10 pt-8">
                  <p className="font-display text-2xl">{office.city}</p>
                  <p className="mt-4 text-sm leading-relaxed text-cream/60">
                    {office.address}
                    <br />
                    {office.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-section" index={4}>
            <TextLink href="/contact" light>
              Get in Touch
            </TextLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
