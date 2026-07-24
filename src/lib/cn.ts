type ClassValue = string | number | null | false | undefined;

/** Minimal className joiner — avoids an extra dependency. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ');
}
