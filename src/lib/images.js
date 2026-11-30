// Builds an Unsplash image link from a photo ID.
// The size settings keep downloads small; Next.js <Image> resizes further for each screen.
export function unsplash(photoId, width = 1200) {
  return `https://images.unsplash.com/photo-${photoId}?w=${width}&q=80&auto=format&fit=crop`;
}
