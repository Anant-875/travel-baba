// utils/placeholderImage.js
// Returns a placeholder image path when an attraction has no photo.

export const PLACEHOLDER_IMAGE = "/placeholder.jpg";

export function getImageOrPlaceholder(imageUrl) {
  return imageUrl && imageUrl.trim().length > 0 ? imageUrl : PLACEHOLDER_IMAGE;
}
