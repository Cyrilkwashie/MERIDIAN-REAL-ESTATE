import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import ListingsIndex from "@/components/listings/ListingsIndex";
import { getAllProperties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Listings — Meridian",
  description:
    "A curated collection of exceptional residential properties across the United States.",
};

export default function ListingsPage() {
  const properties = getAllProperties();

  return (
    <>
      <PageHeader
        eyebrow="Collection"
        title="Current listings"
        description="Five properties. Each presented on its own terms — architecture first, details when you are ready."
        image={{
          src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=2400&q=85",
          alt: "Coastal residence with floor-to-ceiling glass",
        }}
      />
      <ListingsIndex properties={properties} />
    </>
  );
}
