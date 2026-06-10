import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import ContactForm from "@/components/contact/ContactForm";
import Reveal from "@/components/ui/Reveal";
import { getPropertyBySlug } from "@/data/properties";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Meridian",
  description: "Reach Meridian to discuss a property, a sale, or advisory services.",
};

type Props = {
  searchParams: { property?: string };
};

export default function ContactPage({ searchParams }: Props) {
  const property = searchParams.property
    ? getPropertyBySlug(searchParams.property)
    : undefined;

  const defaultSubject = property
    ? "Property Viewing"
    : "General Inquiry";

  return (
    <>
      <PageHeader
        variant="compact"
        eyebrow="Contact"
        title="Begin a conversation"
        description="We respond to every inquiry personally — typically within one business day."
      />

      <section className="pb-section">
        <div className="mx-auto max-w-grid px-gutter">
          <div className="grid gap-section lg:grid-cols-12 lg:gap-gutter">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs uppercase tracking-[0.2em] text-ink/40">
                  Direct
                </p>
                <div className="mt-6 space-y-3 text-ink/70">
                  <p>
                    <a
                      href={`mailto:${site.email}`}
                      className="transition-colors hover:text-ink"
                    >
                      {site.email}
                    </a>
                  </p>
                  <p>
                    <a
                      href={`tel:${site.phone.replace(/\D/g, "")}`}
                      className="transition-colors hover:text-ink"
                    >
                      {site.phone}
                    </a>
                  </p>
                </div>
              </Reveal>

              <Reveal className="mt-section" index={1}>
                <p className="text-xs uppercase tracking-[0.2em] text-ink/40">
                  Offices
                </p>
                <ul className="mt-6 space-y-4 text-sm text-ink/60">
                  {site.offices.map((office) => (
                    <li key={office}>{office}</li>
                  ))}
                </ul>
              </Reveal>

              {property && (
                <Reveal className="mt-section" index={2}>
                  <p className="text-xs uppercase tracking-[0.2em] text-ink/40">
                    Regarding
                  </p>
                  <p className="mt-4 font-display text-2xl">{property.name}</p>
                  <p className="mt-2 text-sm text-ink/50">{property.address}</p>
                </Reveal>
              )}
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <ContactForm subject={defaultSubject} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
