"use client";

import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";
import PropertyGallery from "@/components/listings/PropertyGallery";
import type { Property } from "@/data/properties";

type PropertyDetailProps = {
  property: Property;
};

export default function PropertyDetail({ property }: PropertyDetailProps) {
  const hero = property.images[0];

  return (
    <>
      <section className="relative min-h-[70vh] overflow-hidden lg:min-h-[85vh]">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        <div className="relative flex min-h-[70vh] flex-col justify-end px-gutter pb-16 pt-36 lg:min-h-[85vh] lg:pb-24">
          <div className="mx-auto w-full max-w-grid">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                {property.region} · {hero.room}
              </p>
              <h1 className="mt-4 max-w-4xl font-display text-hero text-cream text-balance">
                {property.name}
              </h1>
              <p className="mt-4 text-cream/70">{property.address}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-section">
        <div className="mx-auto max-w-grid px-gutter">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-gutter">
            <Reveal className="lg:col-span-7">
              <p className="text-xl leading-relaxed text-ink/75">
                {property.description}
              </p>
            </Reveal>
            <Reveal className="lg:col-span-4 lg:col-start-9" index={1}>
              <p className="text-2xl">{property.price}</p>
              <p className="mt-3 text-ink/60">{property.stats}</p>
              <p className="mt-6 text-sm text-ink/45">
                {property.images.length} photographs · Private showing by
                appointment
              </p>
              <div className="mt-10">
                <TextLink href={`/contact?property=${property.id}`}>
                  Request Private Showing
                </TextLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PropertyGallery images={property.images} />

      {property.story && property.story.length > 0 && (
        <section className="border-t border-ink/5 py-section">
          <div className="mx-auto max-w-grid px-gutter">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.25em] text-ink/40">
                Narrative
              </p>
            </Reveal>
            <div className="mt-12 grid gap-section lg:grid-cols-2">
              {property.story.map((block, i) => (
                <Reveal key={block.title} index={i}>
                  <div className="border-t border-ink/10 pt-10">
                    <p className="text-xs uppercase tracking-[0.2em] text-accent">
                      {block.title}
                    </p>
                    <p className="mt-4 text-lg leading-relaxed text-ink/70">
                      {block.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {property.features && property.features.length > 0 && (
        <section className="bg-ink py-section text-cream">
          <div className="mx-auto max-w-grid px-gutter">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.25em] text-cream/40">
                Details
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {property.features.map((feature, i) => (
                <Reveal key={feature} index={i}>
                  <li className="border-t border-cream/10 pt-6 text-cream/75">
                    {feature}
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-section" index={property.features.length}>
              <TextLink href="/contact" light>
                Speak with an Advisor
              </TextLink>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
