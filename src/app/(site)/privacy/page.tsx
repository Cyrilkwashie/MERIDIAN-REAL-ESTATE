import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy — Meridian",
  description: "Meridian Realty privacy policy.",
};

const sections = [
  {
    title: "Information we collect",
    body: "When you contact us through our website, we collect the information you provide — name, email, phone number, and message content. We may also collect standard web analytics data including pages visited and referral source.",
  },
  {
    title: "How we use information",
    body: "We use contact information solely to respond to inquiries and provide brokerage services. We do not sell personal information to third parties. Analytics data helps us understand how visitors use our site.",
  },
  {
    title: "Sharing",
    body: "We may share information with service providers who assist in operating our website and conducting our business, subject to confidentiality obligations. We may disclose information when required by law.",
  },
  {
    title: "Your choices",
    body: "You may request access to, correction of, or deletion of your personal information by contacting us at hello@meridian.com. You may opt out of non-essential communications at any time.",
  },
  {
    title: "Updates",
    body: "This policy may be updated periodically. The date of the most recent revision appears below.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        variant="compact"
        eyebrow="Legal"
        title="Privacy Policy"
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
