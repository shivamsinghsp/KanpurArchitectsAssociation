export function validateGoogleMapsUrl(input: string | null | undefined): string {
  if (!input) return "";
  let trimmed = input.trim();
  if (!trimmed) return "";

  // Auto-prefix https:// if user pasted without protocol
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`;
  }

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    throw new Error("Invalid URL format.");
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("Google Maps URL must use https:// or http://");
  }

  const hostname = url.hostname.toLowerCase();

  // Allowed short links & mobile links: maps.app.goo.gl, maps.google.com, goo.gl (path /maps), g.co (path /maps)
  if (
    hostname === "maps.app.goo.gl" ||
    hostname === "maps.google.com" ||
    (hostname === "goo.gl" && url.pathname.startsWith("/maps")) ||
    (hostname === "g.co" && url.pathname.startsWith("/maps"))
  ) {
    return url.toString();
  }

  // Allowed: google.com, google.co.in, or any google.[tld] IF path starts with /maps or /search
  if (/(^|\.)google\.[a-z]{2,}(\.[a-z]{2,})?$/i.test(hostname)) {
    if (url.pathname.startsWith("/maps") || url.pathname.startsWith("/search")) {
      return url.toString();
    }
  }

  throw new Error("Please provide a valid Google Maps link (e.g. https://maps.app.goo.gl/... or https://www.google.com/maps/...)");
}

export function resolveGoogleMapsUrl(item: {
  googleMapsUrl?: string | null;
  officeLocation?: string | null;
  pincode?: string | null;
  name?: string | null;
}): string {
  // If a custom URL is provided, check if it's usable
  if (item.googleMapsUrl && typeof item.googleMapsUrl === 'string') {
    const trimmed = item.googleMapsUrl.trim();
    // Known dummy test URLs from seed/test data that return 404
    const isKnownDummy = [
      'https://maps.app.goo.gl/p2R72sbmNt8g8nKR6',
      'https://maps.app.goo.gl/KzAcoxkaDfUBxHuZ7',
      'https://maps.app.goo.gl/Ldjm2e9Ez19XFMLZ8',
      'https://maps.app.goo.gl/NfqzGXG2inrgFPrJ7',
      'https://maps.app.goo.gl/2s9H7G4EzC4jyLXZ9',
    ].includes(trimmed);

    // Direct www.google.com or maps.google.com links always work reliably
    const isDirectGoogleMaps = /^https?:\/\/(www\.)?(maps\.)?google\.[a-z]{2,}(\.[a-z]{2,})?\/maps/i.test(trimmed);
    if (isDirectGoogleMaps) {
      return trimmed;
    }

    // If it's a short link (maps.app.goo.gl or goo.gl) but we have an officeLocation,
    // prefer the officeLocation search link on www.google.com because maps.app.goo.gl
    // frequently times out / gets blocked on Indian ISPs (Jio/Airtel).
    const isShortLink = /^https?:\/\/(maps\.app\.goo\.gl|goo\.gl)\//i.test(trimmed);
    if (!isShortLink && !isKnownDummy && /^https?:\/\//i.test(trimmed)) {
      return trimmed;
    }
  }

  // Fallback to official Google Maps search query using office location and pincode
  if (item.officeLocation && item.officeLocation.trim()) {
    const parts = [item.officeLocation.trim()];
    if (item.pincode && item.pincode.trim() && !item.officeLocation.includes(item.pincode.trim())) {
      parts.push(item.pincode.trim());
    }
    const query = parts.join(', ');
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  // If no office location but a short link was provided, return it as last resort
  if (item.googleMapsUrl && typeof item.googleMapsUrl === 'string' && /^https?:\/\//i.test(item.googleMapsUrl.trim())) {
    return item.googleMapsUrl.trim();
  }

  return "";
}
