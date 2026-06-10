import Link from "next/link";
import { footerLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-grid px-gutter py-section">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-section-title text-cream">
              {site.name}
            </p>
            <p className="mt-6 max-w-sm leading-relaxed text-cream/60">
              Representing exceptional residential properties across the United
              States. {site.offices.join(" · ")}
            </p>
            <div className="mt-10 space-y-2 text-sm text-cream/70">
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-cream"
                >
                  {site.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${site.phone.replace(/\D/g, "")}`}
                  className="transition-colors hover:text-cream"
                >
                  {site.phone}
                </a>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <p className="mb-5 text-xs uppercase tracking-[0.2em] text-cream/40">
                  {title}
                </p>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-cream/70 transition-colors hover:text-cream"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-section flex flex-col gap-6 border-t border-cream/10 pt-10 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-xs leading-relaxed text-cream/40">
            Meridian Realty is an Equal Housing Opportunity brokerage. All
            material presented herein is intended for information purposes
            only. Information deemed reliable but not guaranteed.
          </p>
          <div className="flex items-center gap-3 text-xs text-cream/40">
            <span
              className="flex h-8 w-8 items-center justify-center border border-cream/20 text-[10px] leading-none"
              aria-label="Equal Housing Opportunity"
            >
              =
            </span>
            <span>Equal Housing Opportunity</span>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 text-xs text-cream/30 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Meridian Realty Group</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-cream/50">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-cream/50">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
