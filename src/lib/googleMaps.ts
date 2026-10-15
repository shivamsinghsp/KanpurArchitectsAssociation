export function validateGoogleMapsUrl(input: string | null | undefined): string {
  if (!input) return "";
  let trimmed = input.trim();
  if (!trimmed) return "";

  // Auto-prefix https:// if user pasted without protocol
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`;
  }

  try {
    const url = new URL(trimmed);
    return url.toString();
  } catch {
    throw new Error("Invalid URL format.");
  }
}

export function resolveGoogleMapsUrl(item: {
  googleMapsUrl?: string | null;
  officeLocation?: string | null;
  pincode?: string | null;
  name?: string | null;
}): string {
  // 1. If custom link is provided, use it directly without any filters or blocking
  if (item.googleMapsUrl && typeof item.googleMapsUrl === 'string') {
    let trimmed = item.googleMapsUrl.trim();
    if (trimmed) {
      if (!/^https?:\/\//i.test(trimmed)) {
        trimmed = `https://${trimmed}`;
      }
      return trimmed;
    }
  }

  // 2. Fallback to Google Maps search using office location and pincode
  if (item.officeLocation && item.officeLocation.trim()) {
    const parts = [item.officeLocation.trim()];
    if (item.pincode && item.pincode.trim() && !item.officeLocation.includes(item.pincode.trim())) {
      parts.push(item.pincode.trim());
    }
    const query = parts.join(', ');
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  return "";
}
