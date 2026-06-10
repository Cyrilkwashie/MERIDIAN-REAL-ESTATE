export const site = {
  name: "Meridian",
  tagline: "Properties of distinction",
  email: "hello@meridian.com",
  phone: "+1 (212) 555-0198",
  offices: ["New York", "Los Angeles", "Aspen", "Palm Beach"],
} as const;

export const navLinks = [
  { label: "Listings", href: "/listings" },
  { label: "Sell", href: "/sell" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = {
  Properties: [
    { label: "Current Listings", href: "/listings" },
    { label: "Private Sales", href: "/listings" },
    { label: "Recent Transactions", href: "/about" },
  ],
  Services: [
    { label: "Acquisition", href: "/listings" },
    { label: "Disposition", href: "/sell" },
    { label: "Advisory", href: "/contact" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/contact" },
  ],
} as const;
