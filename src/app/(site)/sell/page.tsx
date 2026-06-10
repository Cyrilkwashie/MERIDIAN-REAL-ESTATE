import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/layout/PageHeader";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";

export const metadata: Metadata = {
  title: "Sell — Meridian",
  description:
    "Advisory and disposition services for owners of significant residential property.",
};

const process = [
  {
    step: "01",
    title: "Assessment",
    body: "We visit the property, review comparable sales, and discuss your timeline. No obligation, no listing presentation deck.",
  },
  {
    step: "02",
    title: "Positioning",
    body: "Photography, narrative, and buyer outreach tailored to the architecture — not a template marketing package.",
  },
  {
    step: "03",
    title: "Execution",
    body: "Private showings for qualified buyers. Direct negotiation. Transaction management through closing.",
  },
];

export default function SellPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sell"
        title="When the architecture speaks for itself"
        description="We advise owners of significant residential property on timing, positioning, and buyer outreach — without the noise of mass-market marketing."
        image={{
          src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=2400&q=85",
          alt: "Residential property with mature landscape at golden hour",
        }}
      />

      <section className="py-section">
        <div className="mx-auto max-w-grid px-gutter">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-gutter">
            <Reveal className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.25em] text-ink/40">
                Disposition
              </p>
              <h2 className="mt-6 font-display text-section-title text-balance">
                A different kind of listing
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-6 lg:col-start-7" index={1}>
              <p className="text-lg leading-relaxed text-ink/70">
                Most brokerages optimize for volume. Meridian optimizes for fit —
                matching exceptional properties with buyers who understand what
                they are acquiring. That means fewer showings, more qualified
                conversations, and often a better outcome for the seller.
              </p>
              <p className="mt-6 leading-relaxed text-ink/60">
                We represent properties from $4M to $50M+ across our four office
                regions. Many never appear on public portals. If discretion
                matters, we can structure a private sale entirely off-market.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/5 py-section">
        <div className="mx-auto max-w-grid px-gutter">
          <div className="grid gap-section lg:grid-cols-3">
            {process.map((item, i) => (
              <Reveal key={item.step} index={i}>
                <div className="border-t border-ink/10 pt-10">
                  <p className="text-xs tracking-[0.3em] text-accent">{item.step}</p>
                  <h3 className="mt-4 font-display text-3xl">{item.title}</h3>
                  <p className="mt-4 leading-relaxed text-ink/65">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section">
        <div className="mx-auto max-w-grid px-gutter">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-gutter">
            <Reveal className="relative aspect-[16/10] lg:col-span-7">
              <Image
                src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1600&q=85"
                alt="Kitchen detail with natural stone and warm light"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </Reveal>
            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal index={1}>
                <p className="text-xs uppercase tracking-[0.25em] text-ink/40">
                  What we provide
                </p>
                <ul className="mt-8 space-y-4 text-ink/70">
                  <li className="border-t border-ink/10 pt-4">
                    Architectural photography and editorial narrative
                  </li>
                  <li className="border-t border-ink/10 pt-4">
                    Qualified buyer network across four markets
                  </li>
                  <li className="border-t border-ink/10 pt-4">
                    Pricing strategy and market analysis
                  </li>
                  <li className="border-t border-ink/10 pt-4">
                    Full transaction coordination through closing
                  </li>
                </ul>
                <div className="mt-10">
                  <TextLink href="/contact">Discuss Your Property</TextLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
