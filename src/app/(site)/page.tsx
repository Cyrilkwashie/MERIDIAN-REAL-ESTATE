import Hero from "@/components/sections/Hero";
import HomeIntro from "@/components/sections/HomeIntro";
import FeaturedListing from "@/components/sections/FeaturedListing";
import PropertyFullWidth from "@/components/sections/PropertyFullWidth";
import PropertyDiptych from "@/components/sections/PropertyDiptych";
import { collection } from "@/data/properties";

export default function HomePage() {
  const [aspen, greenwich] = collection;

  return (
    <>
      <Hero />
      <HomeIntro />
      <FeaturedListing />
      <PropertyFullWidth property={aspen} />
      <PropertyDiptych property={greenwich} />
    </>
  );
}
