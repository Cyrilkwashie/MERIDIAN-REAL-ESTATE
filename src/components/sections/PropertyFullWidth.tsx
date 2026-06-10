"use client";

import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";
import type { Property } from "@/data/properties";

type PropertyFullWidthProps = {
  property: Property;
};

export default function PropertyFullWidth({ property }: PropertyFullWidthProps) {
  const image = property.images[0];

  return (
    <section className="py-section">
      <div className="mx-auto max-w-grid px-gutter">
        <Reveal index={0}>
          <div className="editorial-image aspect-[16/9] w-full lg:aspect-[21/9]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1440px"
            />
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-gutter">
          <Reveal className="lg:col-span-7" index={1}>
            <h2 className="font-display text-section-title text-balance">
              {property.name}
            </h2>
            <p className="mt-3 text-ink/50">{property.address}</p>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:pt-2" index={2}>
            <p className="text-lg">{property.price}</p>
            <p className="mt-2 text-ink/60">{property.stats}</p>
            {property.description && (
              <p className="mt-6 max-w-md leading-relaxed text-ink/70">
                {property.description}
              </p>
            )}
            <div className="mt-8">
              <TextLink href={`/listings/${property.id}`}>View Property</TextLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
