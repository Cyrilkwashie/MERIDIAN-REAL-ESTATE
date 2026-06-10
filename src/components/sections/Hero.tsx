"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextLink from "@/components/ui/TextLink";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2400&q=85";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.35], [0, -40]);

  return (
    <section ref={containerRef} className="relative h-[100svh] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: imageY }}>
        <Image
          src={HERO_IMAGE}
          alt="Contemporary residence at dusk with warm interior light"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/10 to-transparent" />
      </motion.div>

      <motion.div
        className="relative z-10 flex h-full flex-col justify-end px-gutter pb-16 lg:pb-24"
        style={{ opacity: textOpacity, y: textY }}
      >
        <div className="mx-auto w-full max-w-grid">
          <div className="max-w-2xl lg:ml-auto lg:text-right">
            <h1 className="font-display text-hero text-cream">Meridian</h1>
            <p className="mt-4 text-lg text-cream/80 lg:text-xl">
              Properties of distinction
            </p>
            <div className="mt-10 lg:flex lg:justify-end">
              <TextLink href="/listings" light>
                View Collection
              </TextLink>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
