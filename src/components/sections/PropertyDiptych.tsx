"use client";

import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";
import type { Property } from "@/data/properties";

type PropertyDiptychProps = {
  property: Property;
};

export default function PropertyDiptych({ property }: PropertyDiptychProps) {
  const [primary, secondary] = property.images;

  return (
    <section className="py-section">
      <div className="mx-auto max-w-grid px-gutter">
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-8" index={0}>
            <h2 className="font-display text-section-title text-balance">
              {property.name}
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:pt-4" index={1}>
            <p className="text-ink/50">{property.address}</p>
            <p className="mt-4 text-lg">{property.price}</p>
            <p className="mt-1 text-ink/60">{property.stats}</p>
          </Reveal>
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-gutter">
          <Reveal
            className="editorial-image aspect-[4/3] lg:col-span-7 lg:aspect-[3/4]"
            index={2}
          >
            <Image
              src={primary.src}
              alt={primary.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </Reveal>
          {secondary && (
            <Reveal
              className="editorial-image aspect-[4/3] lg:col-span-5 lg:aspect-[4/5]"
              index={3}
            >
              <Image
                src={secondary.src}
                alt={secondary.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </Reveal>
          )}
        </div>

        {property.description && (
          <Reveal className="mt-12 max-w-xl" index={4}>
            <p className="leading-relaxed text-ink/70">{property.description}</p>
            <div className="mt-8">
              <TextLink href={`/listings/${property.id}`}>View Property</TextLink>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
