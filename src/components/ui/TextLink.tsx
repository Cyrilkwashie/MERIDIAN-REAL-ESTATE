import Link from "next/link";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  light?: boolean;
};

export default function TextLink({
  href,
  children,
  className = "",
  light = false,
}: TextLinkProps) {
  const color = light
    ? "text-cream/90 hover:text-cream"
    : "text-ink hover:text-ink/70";

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-sm tracking-wide transition-colors duration-500 ${color} ${className}`}
    >
      <span className="relative pb-0.5">
        {children}
        <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 bg-accent transition-transform duration-500 group-hover:scale-x-75" />
      </span>
      <span
        aria-hidden
        className="transition-transform duration-500 group-hover:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}
