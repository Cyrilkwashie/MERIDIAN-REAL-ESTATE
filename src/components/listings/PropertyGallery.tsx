"use client";

import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import type { PropertyImage } from "@/data/properties";

type PropertyGalleryProps = {
  images: PropertyImage[];
};

function GalleryImage({
  image,
  aspect = "wide",
  index = 0,
  showCaption = true,
}: {
  image: PropertyImage;
  aspect?: "wide" | "landscape" | "portrait" | "square";
  index?: number;
  showCaption?: boolean;
}) {
  const aspects = {
    wide: "aspect-[21/9] lg:aspect-[2.4/1]",
    landscape: "aspect-[4/3] lg:aspect-[16/10]",
    portrait: "aspect-[4/5] lg:aspect-[3/4]",
    square: "aspect-square lg:aspect-[5/4]",
  };

  return (
    <Reveal index={index}>
      <figure>
        <div className={`editorial-image relative ${aspects[aspect]}`}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1200px"
          />
        </div>
        {showCaption && (
          <figcaption className="mt-4 flex items-baseline justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">
              {image.room}
            </p>
            <p className="hidden max-w-md text-right text-sm text-ink/45 sm:block">
              {image.alt}
            </p>
          </figcaption>
        )}
      </figure>
    </Reveal>
  );
}

export default function PropertyGallery({ images }: PropertyGalleryProps) {
  const gallery = images.slice(1);
  const chunks: PropertyImage[][] = [];

  // Group into editorial pairs and singles — avoids a repetitive single-column stack
  let i = 0;
  while (i < gallery.length) {
    const remaining = gallery.length - i;
    if (remaining >= 2 && (i / 2) % 2 === 0) {
      chunks.push(gallery.slice(i, i + 2));
      i += 2;
    } else {
      chunks.push([gallery[i]]);
      i += 1;
    }
  }

  return (
    <section className="border-t border-ink/5 py-section">
      <div className="mx-auto max-w-grid px-gutter">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-ink/40">
            The Property
          </p>
          <h2 className="mt-4 font-display text-section-title">
            Room by room
          </h2>
          <p className="mt-4 max-w-xl text-ink/55">
            {gallery.length} spaces across the residence — exterior, living,
            private quarters, and landscape.
          </p>
        </Reveal>

        <div className="mt-section space-y-section">
          {chunks.map((chunk, chunkIndex) => {
            if (chunk.length === 2) {
              return (
                <div
                  key={`pair-${chunk[0].src}`}
                  className="grid gap-8 lg:grid-cols-12 lg:gap-gutter"
                >
                  <div className="lg:col-span-7">
                    <GalleryImage
                      image={chunk[0]}
                      aspect="landscape"
                      index={chunkIndex * 2}
                    />
                  </div>
                  <div className="lg:col-span-5 lg:pt-16">
                    <GalleryImage
                      image={chunk[1]}
                      aspect="portrait"
                      index={chunkIndex * 2 + 1}
                    />
                  </div>
                </div>
              );
            }

            const image = chunk[0];
            const layout = chunkIndex % 3;

            if (layout === 0) {
              return (
                <GalleryImage
                  key={image.src}
                  image={image}
                  aspect="wide"
                  index={chunkIndex}
                />
              );
            }

            if (layout === 1) {
              return (
                <div
                  key={image.src}
                  className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-gutter"
                >
                  <div className="lg:col-span-4">
                    <Reveal index={chunkIndex}>
                      <p className="text-xs uppercase tracking-[0.2em] text-accent">
                        {image.room}
                      </p>
                      <p className="mt-4 font-display text-3xl leading-tight">
                        {image.alt.split(",")[0]}
                      </p>
                    </Reveal>
                  </div>
                  <div className="lg:col-span-8">
                    <GalleryImage
                      image={image}
                      aspect="landscape"
                      index={chunkIndex}
                      showCaption={false}
                    />
                  </div>
                </div>
              );
            }

            return (
              <div key={image.src} className="lg:mx-auto lg:w-10/12">
                <GalleryImage
                  image={image}
                  aspect="portrait"
                  index={chunkIndex}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
