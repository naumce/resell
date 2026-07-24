/** Convert a #rrggbb hex string to a space-separated "r g b" triplet for rgb() with alpha. */
export function hexToRgbTriplet(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

/** CSS custom properties that set the active accent for a subtree. */
export function accentVars(hex: string): React.CSSProperties {
  return {
    ['--accent' as string]: hexToRgbTriplet(hex),
    ['--accent-hex' as string]: hex,
  };
}
