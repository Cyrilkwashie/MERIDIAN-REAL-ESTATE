import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Terms of Use — Meridian",
  description: "Meridian Realty terms of use.",
};

const sections = [
  {
    title: "Use of this site",
    body: "This website is provided for informational purposes regarding Meridian Realty Group and its property listings. Content is subject to change without notice.",
  },
  {
    title: "Listing information",
    body: "Property details including price, availability, and specifications are deemed reliable but not guaranteed. All listings are subject to prior sale, withdrawal, or change in price. Square footage and acreage are approximate.",
  },
  {
    title: "Intellectual property",
    body: "Photography, text, and design elements on this site are owned by Meridian or used under license. Reproduction without written permission is prohibited.",
  },
  {
    title: "No agency relationship",
    body: "Use of this website does not create a broker-client relationship. Such a relationship is established only through a signed agreement with Meridian Realty Group.",
  },
  {
    title: "Limitation of liability",
    body: "Meridian shall not be liable for any damages arising from use of this website or reliance on its content. Users access the site at their own risk.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        variant="compact"
        eyebrow="Legal"
        title="Terms of Use"
        description="Last updated June 2026."
      />
      <section className="pb-section">
        <div className="mx-auto max-w-grid px-gutter">
          <div className="max-w-2xl space-y-12">
            {sections.map((section) => (
              <div key={section.title} className="border-t border-ink/10 pt-10">
                <h2 className="font-display text-2xl">{section.title}</h2>
                <p className="mt-4 leading-relaxed text-ink/65">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
