"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";
import type { Property } from "@/data/properties";

type ListingsIndexProps = {
  properties: Property[];
};

export default function ListingsIndex({ properties }: ListingsIndexProps) {
  return (
    <div>
      {properties.map((property, i) => {
        const image = property.images[0];
        const imageRight = i % 2 === 1;

        return (
          <section
            key={property.id}
            className="border-b border-ink/5 py-section last:border-b-0"
          >
            <div className="mx-auto max-w-grid px-gutter">
              <div
                className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-gutter ${
                  imageRight ? "" : ""
                }`}
              >
                <Reveal
                  className={`editorial-image relative aspect-[4/3] lg:col-span-7 lg:aspect-[16/10] ${
                    imageRight ? "lg:order-2" : ""
                  }`}
                  index={0}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                </Reveal>

                <div
                  className={`lg:col-span-5 ${
                    imageRight ? "lg:order-1 lg:pr-4" : "lg:pl-4"
                  }`}
                >
                  <Reveal index={1}>
                    <p className="text-xs uppercase tracking-[0.2em] text-ink/40">
                      {property.region}
                    </p>
                  </Reveal>
                  <Reveal index={2}>
                    <Link href={`/listings/${property.id}`}>
                      <h2 className="mt-4 font-display text-section-title text-balance transition-colors hover:text-ink/70">
                        {property.name}
                      </h2>
                    </Link>
                  </Reveal>
                  <Reveal index={3}>
                    <p className="mt-3 text-ink/50">{property.address}</p>
                    <p className="mt-8 text-lg">{property.price}</p>
                    <p className="mt-2 text-ink/60">{property.stats}</p>
                  </Reveal>
                  <Reveal index={4}>
                    <p className="mt-6 max-w-md leading-relaxed text-ink/65">
                      {property.description}
                    </p>
                  </Reveal>
                  <Reveal index={5}>
                    <span className="mt-10 inline-block">
                      <TextLink href={`/listings/${property.id}`}>
                        View Property
                      </TextLink>
                    </span>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
