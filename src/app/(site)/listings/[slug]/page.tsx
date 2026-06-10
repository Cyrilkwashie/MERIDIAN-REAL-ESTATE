import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PropertyDetail from "@/components/listings/PropertyDetail";
import { getAllProperties, getPropertyBySlug } from "@/data/properties";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return getAllProperties().map((property) => ({ slug: property.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const property = getPropertyBySlug(params.slug);
  if (!property) return { title: "Property — Meridian" };

  return {
    title: `${property.name} — Meridian`,
    description: property.description,
  };
}

export default function ListingDetailPage({ params }: Props) {
  const property = getPropertyBySlug(params.slug);
  if (!property) notFound();

  return <PropertyDetail property={property} />;
}
