export function productGalleryImages(gallery: readonly string[], variantImage: string | null | undefined, image: string | null | undefined, hasCuratedGallery: boolean): string[] {
  const productImages = [...new Set(gallery.filter(Boolean))];
  if (hasCuratedGallery) {
    return variantImage && productImages.includes(variantImage)
      ? [variantImage, ...productImages.filter((item) => item !== variantImage)]
      : productImages;
  }
  return [...new Set([variantImage, ...productImages, image].filter((item): item is string => Boolean(item)))];
}

export function usesReferencePhotos(hasLocalGallery: boolean, isLive: boolean): boolean {
  return hasLocalGallery && !isLive;
}
