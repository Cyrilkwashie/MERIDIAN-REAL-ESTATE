/** Verified Unsplash photo IDs — removed photos are excluded */
export const photos = {
  exteriorGlass: "1613490493576-7fde63acd811",
  exteriorDusk: "1600596542815-ffad4c1539a9",
  exteriorClassic: "1600585154340-be6161a56a0c",
  architecture: "1605146769289-440113cc3d00",
  living: "1502672260266-1c1ef2d93688",
  livingAlt: "1600210492493-0946911123ea",
  dining: "1570129477492-45c003edd2be",
  kitchen: "1600566753190-17f0baa2a6c3",
  bedroom: "1600607687939-ce8a6c25118c",
  bathroom: "1600566752355-35792bedcfea",
  terrace: "1600607687920-4e2a09cf159d",
  garden: "1600585154526-990dced4db0d",
} as const;

export type PhotoKey = keyof typeof photos;

/** Unsplash CDN URL — auto=format&fit=crop required for Next.js image optimizer */
export function unsplash(id: string, width = 1800) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=85`;
}

export function photo(key: PhotoKey, width = 1800) {
  return unsplash(photos[key], width);
}
