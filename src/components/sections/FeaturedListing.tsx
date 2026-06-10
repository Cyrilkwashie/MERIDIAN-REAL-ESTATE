"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";
import { EASE_EDITORIAL } from "@/lib/motion";
import { featuredStory, flagship } from "@/data/properties";

export default function FeaturedListing() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeImage, setActiveImage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Crossfade driven by scroll position through the story blocks
  const imageIndex = useTransform(scrollYProgress, [0.15, 0.85], [0, 3]);

  useEffect(() => {
    const unsubscribe = imageIndex.on("change", (v) => {
      const idx = Math.min(
        flagship.images.length - 1,
        Math.max(0, Math.round(v))
      );
      setActiveImage(idx);
    });
    return unsubscribe;
  }, [imageIndex]);

  return (
    <section ref={sectionRef} className="relative bg-ink text-cream">
      <div className="mx-auto max-w-grid px-gutter py-section">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-cream/40">
            Flagship Listing
          </p>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-gutter">
          {/* Sticky image panel — stays fixed while story scrolls */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-6rem)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden lg:h-full lg:aspect-auto">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={activeImage}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    // Crossfade — 1.2s matches the deliberate editorial pace
                    transition={{ duration: 1.2, ease: EASE_EDITORIAL }}
                  >
                    <Image
                      src={flagship.images[activeImage].src}
                      alt={flagship.images[activeImage].alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Scrolling narrative */}
          <div className="lg:col-span-6 lg:py-8">
            <Reveal index={0}>
              <h2 className="font-display text-section-title text-balance">
                {flagship.name}
              </h2>
              <p className="mt-4 text-cream/50">{flagship.address}</p>
              <p className="mt-8 text-xl">{flagship.price}</p>
              <p className="mt-2 text-cream/60">{flagship.stats}</p>
            </Reveal>

            <div className="mt-section space-y-section">
              {featuredStory.map((block, i) => (
                <Reveal key={block.title} index={i + 1}>
                  <div className="border-t border-cream/10 pt-10">
                    <p className="text-xs uppercase tracking-[0.2em] text-accent">
                      {block.title}
                    </p>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-cream/75">
                      {block.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-section" index={featuredStory.length + 1}>
              <TextLink href={`/listings/${flagship.id}`} light>
                Request Private Showing
              </TextLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
