/**
 * Centralized designation configuration for the Kanpur Architect Association.
 *
 * Every designation used throughout the app (forms, queries, classification,
 * admin filters) is derived from this single source of truth.
 *
 * To add or retire a designation, update the DESIGNATIONS array below.
 * No other file should hard-code designation strings.
 */

export type DesignationClassification = 'member' | 'executive';

export interface Designation {
  /** Stable internal value stored in the database (Architect.role). */
  value: string;
  /** Human-readable label shown in forms and UI. */
  label: string;
  /** Whether this designation classifies the person as a member or executive. */
  classification: DesignationClassification;
  /** Controls display ordering on the Our Executives page (lower = first). */
  displayOrder: number;
  /** When false, the designation won't appear in dropdowns for new assignments. */
  active: boolean;
}

/**
 * Master list of approved designations.
 *
 * IMPORTANT: The `value` field must never be renamed once records exist in the
 * database — doing so would orphan existing records. To retire a designation,
 * set `active: false` instead of removing it.
 */
export const DESIGNATIONS: readonly Designation[] = [
  { value: 'President',        label: 'President',        classification: 'executive', displayOrder: 1,  active: true },
  { value: 'Vice President',   label: 'Vice President',   classification: 'executive', displayOrder: 2,  active: true },
  { value: 'Secretary',        label: 'Secretary',        classification: 'executive', displayOrder: 3,  active: true },
  { value: 'Joint Secretary',  label: 'Joint Secretary',  classification: 'executive', displayOrder: 4,  active: true },
  { value: 'Treasurer',        label: 'Treasurer',        classification: 'executive', displayOrder: 5,  active: true },
  { value: 'Executive Member', label: 'Executive Member', classification: 'executive', displayOrder: 6,  active: true },
  { value: 'Coordinator',      label: 'Coordinator',      classification: 'executive', displayOrder: 7,  active: true },
  { value: 'Member',           label: 'Member',           classification: 'member',    displayOrder: 99, active: true },
] as const;

// ─── Derived helpers (use these everywhere instead of raw strings) ───────────

/** All valid designation values (for schema / server-side validation). */
export const VALID_DESIGNATION_VALUES: readonly string[] = DESIGNATIONS.map((d) => d.value);

/** Only active designations — shown in form dropdowns. */
export const ACTIVE_DESIGNATIONS: readonly Designation[] = DESIGNATIONS.filter((d) => d.active);

/** Only active executive designations — for admin dropdown when assigning leadership. */
export const EXECUTIVE_DESIGNATIONS: readonly Designation[] = DESIGNATIONS.filter(
  (d) => d.active && d.classification === 'executive'
);

/** The set of role values that classify someone as an executive. */
export const EXECUTIVE_ROLE_VALUES: readonly string[] = DESIGNATIONS
  .filter((d) => d.classification === 'executive')
  .map((d) => d.value);

/** The set of role values that classify someone as a regular member. */
export const MEMBER_ROLE_VALUES: readonly string[] = DESIGNATIONS
  .filter((d) => d.classification === 'member')
  .map((d) => d.value);

/** Default designation for new member records (public applications, etc.). */
export const DEFAULT_DESIGNATION = 'Member';

// ─── Classification helpers ─────────────────────────────────────────────────

const executiveSet = new Set(EXECUTIVE_ROLE_VALUES);

/** Returns true if the given role value classifies the person as an executive. */
export function isExecutiveRole(role: string | undefined | null): boolean {
  return executiveSet.has(role ?? '');
}

/** Returns true if the given role value classifies the person as a regular member. */
export function isMemberRole(role: string | undefined | null): boolean {
  return !isExecutiveRole(role);
}

/** Returns true if the given value is a recognized designation. */
export function isValidDesignation(value: string | undefined | null): boolean {
  return VALID_DESIGNATION_VALUES.includes(value ?? '');
}

/**
 * Get display order for a role value.
 * Unknown roles sort to the end.
 */
export function getDesignationOrder(role: string | undefined | null): number {
  const designation = DESIGNATIONS.find((d) => d.value === role);
  return designation?.displayOrder ?? 999;
}
