export function validateGoogleMapsUrl(input: string | null | undefined): string {
  if (!input) return "";
  const trimmed = input.trim();
  if (!trimmed) return "";

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    throw new Error("Invalid URL format.");
  }

  if (url.protocol !== "https:") {
    throw new Error("Google Maps URL must use https://");
  }

  const hostname = url.hostname.toLowerCase();

  // Allowed: maps.app.goo.gl, maps.google.com
  if (hostname === "maps.app.goo.gl" || hostname === "maps.google.com") {
    return url.toString();
  }

  // Allowed: google.com, www.google.com ONLY IF path starts with /maps/
  if (hostname === "google.com" || hostname === "www.google.com") {
    if (!url.pathname.startsWith("/maps/")) {
      throw new Error("Google Maps URL must include /maps/ in the path.");
    }
    return url.toString();
  }

  throw new Error("Please provide a valid Google Maps link (e.g. https://maps.app.goo.gl/... or https://www.google.com/maps/...)");
}
