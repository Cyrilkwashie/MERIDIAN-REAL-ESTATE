"use client";

import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";
import type { Property } from "@/data/properties";

type PropertySplitProps = {
  property: Property;
  imagePosition?: "left" | "right";
};

export default function PropertySplit({
  property,
  imagePosition = "left",
}: PropertySplitProps) {
  const image = property.images[0];
  const isRight = imagePosition === "right";

  return (
    <section className="py-section">
      <div className="mx-auto max-w-grid px-gutter">
        <div
          className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-gutter ${
            isRight ? "" : ""
          }`}
        >
          <Reveal
            className={`editorial-image aspect-[4/5] lg:col-span-7 ${
              isRight ? "lg:order-2" : ""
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
            className={`lg:col-span-5 ${isRight ? "lg:order-1 lg:pr-8" : "lg:pl-8"}`}
          >
            <Reveal index={1}>
              <h2 className="font-display text-section-title text-balance">
                {property.name}
              </h2>
            </Reveal>
            <Reveal index={2}>
              <p className="mt-3 text-ink/50">{property.address}</p>
            </Reveal>
            <Reveal index={3}>
              <p className="mt-8 text-lg">{property.price}</p>
              <p className="mt-2 text-ink/60">{property.stats}</p>
            </Reveal>
            {property.description && (
              <Reveal index={4}>
                <p className="mt-8 leading-relaxed text-ink/70">
                  {property.description}
                </p>
              </Reveal>
            )}
            <Reveal index={5}>
              <div className="mt-10">
                <TextLink href={`/listings/${property.id}`}>View Property</TextLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
