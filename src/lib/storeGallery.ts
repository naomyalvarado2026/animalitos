export function productGalleryImages(gallery: readonly string[], variantImage: string | null | undefined, image: string | null | undefined, preferGallery: boolean): string[] {
  const candidates = preferGallery ? gallery : [variantImage, ...gallery, image];
  return [...new Set(candidates.filter((item): item is string => Boolean(item)))];
}

export function usesReferencePhotos(hasLocalGallery: boolean, isLive: boolean): boolean {
  return hasLocalGallery && !isLive;
}
