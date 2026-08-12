/**
 * Resolve a displayable Council of Architecture registration number.
 * Prefer dedicated `coaNumber`; fall back to legacy non-URL `coaRegistration` text.
 */
export function resolveCoaNumber(architect: {
  coaNumber?: string | null;
  coaRegistration?: string | null;
}): string | null {
  const number = architect.coaNumber?.trim();
  if (number) return number;

  const legacy = architect.coaRegistration?.trim();
  if (legacy && !/^https?:\/\//i.test(legacy)) {
    return legacy;
  }

  return null;
}

export function requireCoaNumber(raw: FormDataEntryValue | null): string {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value) {
    throw new Error("COA No. is required.");
  }
  return value;
}
