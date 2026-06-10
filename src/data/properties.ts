export type PropertyStory = {
  title: string;
  body: string;
};

export type PropertyImage = {
  src: string;
  alt: string;
  room: string;
};

export type Property = {
  id: string;
  name: string;
  address: string;
  region: string;
  price: string;
  stats: string;
  description: string;
  images: PropertyImage[];
  story?: PropertyStory[];
  features?: string[];
};

export const flagship: Property = {
  id: "carmel-cliff",
  name: "Carmel Cliff Residence",
  address: "2847 Scenic Road, Carmel-by-the-Sea, CA",
  region: "California Coast",
  price: "$12,400,000",
  stats: "5 Bed · 4.5 Bath · 6,800 sq ft",
  description:
    "Perched above the Pacific, this residence was conceived as a single continuous gesture toward the horizon — glass, stone, and cedar in quiet dialogue with the coast.",
  images: [
    {
      room: "Exterior",
      src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800&q=85",
      alt: "Oceanfront residence with floor-to-ceiling glass overlooking the Pacific",
    },
    {
      room: "Approach",
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=85",
      alt: "Driveway and cedar-clad façade at dusk",
    },
    {
      room: "Living Room",
      src: "https://images.unsplash.com/photo-1600210492486-724fe641c679?w=1800&q=85",
      alt: "Open living room with Pacific views and neutral furnishings",
    },
    {
      room: "Kitchen",
      src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1800&q=85",
      alt: "Kitchen with stone countertops and warm wood cabinetry",
    },
    {
      room: "Dining",
      src: "https://images.unsplash.com/photo-1600573472591-ee6981f860e6?w=1800&q=85",
      alt: "Dining area with oak table and glass wall to the coast",
    },
    {
      room: "Primary Suite",
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=85",
      alt: "Primary bedroom with panoramic coastal views",
    },
    {
      room: "Primary Bath",
      src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1800&q=85",
      alt: "Primary bath with freestanding tub and stone surfaces",
    },
    {
      room: "Guest Suite",
      src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1800&q=85",
      alt: "Guest bedroom with garden outlook and linen bedding",
    },
    {
      room: "Terrace",
      src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800&q=85",
      alt: "Limestone terrace with infinity pool aligned to the horizon",
    },
    {
      room: "Pool",
      src: "https://images.unsplash.com/photo-1605276374102-dee2bb0b7748?w=1800&q=85",
      alt: "Infinity pool at twilight with ocean beyond",
    },
    {
      room: "Wine Room",
      src: "https://images.unsplash.com/photo-1600047509807-ba8f88d28fc1?w=1800&q=85",
      alt: "Temperature-controlled wine room cut into native stone",
    },
    {
      room: "Detail",
      src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1800&q=85",
      alt: "Board-formed concrete and cedar cladding detail",
    },
  ],
  story: [
    {
      title: "Site",
      body: "The lot falls forty feet toward the water. Rather than fight the grade, the architect stepped the volume — each level opens to a different aspect of the coast.",
    },
    {
      title: "Material",
      body: "Board-formed concrete anchors the lower level. Cedar cladding above weathers to silver. Interior floors are wide-plank white oak, oiled matte.",
    },
    {
      title: "Light",
      body: "South-facing glazing is deeply recessed. Overhangs calibrated to admit winter sun and exclude summer heat. Every primary room catches the last hour of daylight.",
    },
    {
      title: "Living",
      body: "The kitchen, dining, and living share one continuous space — no columns, no visual interruption between cooking, gathering, and the view beyond.",
    },
  ],
  features: [
    "Infinity-edge pool aligned to the horizon line",
    "Temperature-controlled wine room",
    "Four-car subterranean garage",
    "Smart home integration throughout",
  ],
};

export const collection: Property[] = [
  {
    id: "aspen-ridge",
    name: "Aspen Ridge Estate",
    address: "1420 Ridge Road, Aspen, CO",
    region: "Rocky Mountains",
    price: "$18,750,000",
    stats: "6 Bed · 7 Bath · 9,200 sq ft",
    description:
      "A mountain retreat where timber and glass frame alpine light. Private acreage, heated terraces, and a wine cellar cut into native stone.",
    images: [
      {
        room: "Exterior",
        src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=85",
        alt: "Contemporary mountain home at dusk with warm interior glow",
      },
      {
        room: "Great Room",
        src: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1800&q=85",
        alt: "Great room with exposed timber beams and stone fireplace",
      },
      {
        room: "Kitchen",
        src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1800&q=85",
        alt: "Kitchen with walnut cabinetry and mountain views",
      },
      {
        room: "Dining",
        src: "https://images.unsplash.com/photo-1600573472591-ee6981f860e6?w=1800&q=85",
        alt: "Dining room with long table and alpine outlook",
      },
      {
        room: "Primary Suite",
        src: "https://images.unsplash.com/photo-1600210492486-724fe641c679?w=1800&q=85",
        alt: "Primary suite with south-facing glass wall",
      },
      {
        room: "Primary Bath",
        src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1800&q=85",
        alt: "Primary bath with soaking tub and heated stone floors",
      },
      {
        room: "Library",
        src: "https://images.unsplash.com/photo-1600047509807-ba8f88d28fc1?w=1800&q=85",
        alt: "Library with built-in shelving and leather seating",
      },
      {
        room: "Wine Cellar",
        src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1800&q=85",
        alt: "Stone wine cellar cut into the hillside",
      },
      {
        room: "Terrace",
        src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1800&q=85",
        alt: "Heated terrace with views to Independence Pass",
      },
      {
        room: "Spa Pavilion",
        src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800&q=85",
        alt: "Indoor pool and spa pavilion with timber ceiling",
      },
      {
        room: "Guest House",
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=85",
        alt: "Guest house exterior with separate entry",
      },
    ],
    story: [
      {
        title: "Setting",
        body: "Forty-seven acres above the Roaring Fork Valley. Aspen groves frame the approach; the house sits on a natural bench with views south to Independence Pass.",
      },
      {
        title: "Architecture",
        body: "Stone base, cedar upper volumes, standing-seam copper roof. The plan wraps a south-facing courtyard that blocks wind and captures afternoon sun.",
      },
    ],
    features: [
      "Heated drive and terraces",
      "Indoor pool and spa pavilion",
      "Guest house with separate entry",
      "Ski room with boot warmers",
    ],
  },
  {
    id: "greenwich-row",
    name: "Greenwich Row House",
    address: "88 Partridge Lane, Greenwich, CT",
    region: "Connecticut",
    price: "$6,895,000",
    stats: "4 Bed · 3.5 Bath · 4,200 sq ft",
    description:
      "Restored 1920s façade, reimagined interior. Original millwork preserved; kitchen and baths rebuilt with uncompromising materials.",
    images: [
      {
        room: "Façade",
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=85",
        alt: "Classic limestone row house exterior with mature landscaping",
      },
      {
        room: "Entry",
        src: "https://images.unsplash.com/photo-1600047509807-ba8f88d28fc1?w=1800&q=85",
        alt: "Entry hall with original millwork and stair",
      },
      {
        room: "Living Room",
        src: "https://images.unsplash.com/photo-1600210492486-724fe641c679?w=1800&q=85",
        alt: "Living room with restored plaster walls and fireplace",
      },
      {
        room: "Kitchen",
        src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1800&q=85",
        alt: "Kitchen with Calacatta marble and unlacquered brass",
      },
      {
        room: "Dining Room",
        src: "https://images.unsplash.com/photo-1600573472591-ee6981f860e6?w=1800&q=85",
        alt: "Formal dining room with original millwork",
      },
      {
        room: "Primary Suite",
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=85",
        alt: "Primary bedroom with garden views",
      },
      {
        room: "Primary Bath",
        src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1800&q=85",
        alt: "Primary bath with zellige tile and freestanding nickel tub",
      },
      {
        room: "Study",
        src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1800&q=85",
        alt: "Study with built-in bookcases and garden window",
      },
      {
        room: "Garden",
        src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1800&q=85",
        alt: "Rear garden with mature boxwood and bluestone paths",
      },
      {
        room: "Media Room",
        src: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1800&q=85",
        alt: "Lower-level media room with acoustic paneling",
      },
    ],
    story: [
      {
        title: "History",
        body: "Built in 1924 for a textile merchant. The limestone façade and slate roof remain intact; every interior surface was reconsidered over an eighteen-month restoration.",
      },
      {
        title: "Interiors",
        body: "Plaster walls, unlacquered brass hardware, Calacatta marble in the kitchen. Primary bath clad in zellige tile with a freestanding nickel tub.",
      },
    ],
    features: [
      "Original leaded glass windows restored",
      "Garden with mature boxwood",
      "Detached two-car garage",
      "Lower-level media room",
    ],
  },
  {
    id: "palm-courtyard",
    name: "Palm Courtyard Villa",
    address: "901 El Bravo Way, Palm Beach, FL",
    region: "Florida",
    price: "$22,500,000",
    stats: "5 Bed · 6 Bath · 8,100 sq ft",
    description:
      "Courtyard plan around a mature banyan. Limestone floors, hand-plastered walls, and a pool terrace that disappears into the garden.",
    images: [
      {
        room: "Exterior",
        src: "https://images.unsplash.com/photo-1605276374102-dee2bb0b7748?w=1800&q=85",
        alt: "Mediterranean villa with courtyard and palm trees",
      },
      {
        room: "Courtyard",
        src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1800&q=85",
        alt: "Central courtyard anchored by a mature banyan",
      },
      {
        room: "Living Room",
        src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1800&q=85",
        alt: "Living pavilion opening to the garden",
      },
      {
        room: "Kitchen",
        src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1800&q=85",
        alt: "Kitchen with limestone counters and steel-framed windows",
      },
      {
        room: "Primary Suite",
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=85",
        alt: "Primary suite with garden outlook",
      },
      {
        room: "Primary Bath",
        src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1800&q=85",
        alt: "Primary bath with hand-plastered walls and natural light",
      },
      {
        room: "Pool Terrace",
        src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800&q=85",
        alt: "Pool terrace with limestone paving and reflecting plane",
      },
      {
        room: "Summer Kitchen",
        src: "https://images.unsplash.com/photo-1600573472591-ee6981f860e6?w=1800&q=85",
        alt: "Outdoor summer kitchen and dining pavilion",
      },
      {
        room: "Guest Suite",
        src: "https://images.unsplash.com/photo-1600210492486-724fe641c679?w=1800&q=85",
        alt: "Guest suite with courtyard views",
      },
      {
        room: "Garden",
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=85",
        alt: "Native plantings and shell-stone paths through the garden",
      },
      {
        room: "Detail",
        src: "https://images.unsplash.com/photo-1600047509807-ba8f88d28fc1?w=1800&q=85",
        alt: "Limestone floor and plaster wall material detail",
      },
    ],
    story: [
      {
        title: "Plan",
        body: "Single-story pavilion wrapped around a central court. All primary rooms open to the garden through steel-framed openings — no visual barrier between interior and landscape.",
      },
      {
        title: "Landscape",
        body: "A sixty-year banyan anchors the courtyard. Native plantings, shell-stone paths, and a pool that reads as a reflecting plane rather than a feature.",
      },
    ],
    features: [
      "Direct beach access via private lane",
      "Summer kitchen and outdoor dining",
      "Staff quarters with separate entry",
      "Generator and hurricane-rated glazing",
    ],
  },
  {
    id: "tribeca-loft",
    name: "Tribeca Loft",
    address: "415 Greenwich Street, New York, NY",
    region: "New York",
    price: "$9,200,000",
    stats: "3 Bed · 3 Bath · 3,800 sq ft",
    description:
      "Full-floor loft in a converted warehouse. Original timber columns, fourteen-foot ceilings, and a north-facing studio window wall.",
    images: [
      {
        room: "Living Room",
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=85",
        alt: "Loft living space with timber columns and tall windows",
      },
      {
        room: "Kitchen",
        src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1800&q=85",
        alt: "Poliform kitchen with marble island",
      },
      {
        room: "Dining",
        src: "https://images.unsplash.com/photo-1600573472591-ee6981f860e6?w=1800&q=85",
        alt: "Dining area defined by a millwork volume",
      },
      {
        room: "Primary Suite",
        src: "https://images.unsplash.com/photo-1600210492486-724fe641c679?w=1800&q=85",
        alt: "Primary bedroom separated by full-height oak screens",
      },
      {
        room: "Primary Bath",
        src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1800&q=85",
        alt: "Primary bath with honed marble and brushed nickel",
      },
      {
        room: "Studio",
        src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1800&q=85",
        alt: "North-facing studio with fourteen-foot window wall",
      },
      {
        room: "Guest Room",
        src: "https://images.unsplash.com/photo-1600047509807-ba8f88d28fc1?w=1800&q=85",
        alt: "Guest room with cast-iron column and city views",
      },
      {
        room: "Entry",
        src: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1800&q=85",
        alt: "Private keyed elevator entry into the full floor",
      },
      {
        room: "Detail",
        src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1800&q=85",
        alt: "Original cast-iron column and herringbone oak floor",
      },
    ],
    story: [
      {
        title: "Volume",
        body: "Fourteen-foot ceilings, cast-iron columns, white oak floors laid in a herringbone pattern. The floor plan is open but defined by millwork volumes rather than walls.",
      },
    ],
    features: [
      "Private keyed elevator entry",
      "Integrated Sonos and Lutron",
      "Custom Poliform kitchen",
      "Two reserved parking spaces",
    ],
  },
];

export const featuredStory = flagship.story ?? [];

export function getAllProperties(): Property[] {
  return [flagship, ...collection];
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return getAllProperties().find((p) => p.id === slug);
}
