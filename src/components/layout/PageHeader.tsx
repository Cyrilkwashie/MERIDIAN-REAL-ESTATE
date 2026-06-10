import Image from "next/image";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: { src: string; alt: string };
  /** Full-bleed image header vs compact text-only */
  variant?: "image" | "compact";
};

export default function PageHeader({
  eyebrow,
  title,
  description,
  image,
  variant = "image",
}: PageHeaderProps) {
  if (variant === "compact" || !image) {
    return (
      <section className="border-b border-ink/5 pt-32 pb-section lg:pt-40">
        <div className="mx-auto max-w-grid px-gutter">
          {eyebrow && (
            <p className="text-xs uppercase tracking-[0.25em] text-ink/40">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-6 max-w-3xl font-display text-hero text-balance">
            {title}
          </h1>
          {description && (
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/60">
              {description}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[55vh] overflow-hidden lg:min-h-[65vh]">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/20 to-ink/10" />
      <div className="relative flex min-h-[55vh] flex-col justify-end px-gutter pb-16 pt-32 lg:min-h-[65vh] lg:pb-20 lg:pt-40">
        <div className="mx-auto w-full max-w-grid">
          {eyebrow && (
            <p className="text-xs uppercase tracking-[0.25em] text-cream/50">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-6 max-w-3xl font-display text-hero text-cream text-balance">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-xl text-lg text-cream/75">{description}</p>
          )}
        </div>
      </div>
    </section>
  );
}
