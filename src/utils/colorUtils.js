// Generate N well-spaced distinct HSL colors based on a string seed
export function generateUniqueColors(seed, count = 4, sat = 70, light = 52) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
    hash = hash & hash;
  }
  const baseHue = Math.abs(hash) % 360;
  const step = Math.floor(360 / count);
  return Array(count)
    .fill(0)
    .map(
      (_, i) => `hsl(${(baseHue + step * i + 11 * i) % 360},${sat}%,${light}%)`
    );
}

// Generate two distinct colors for treasury box base and lid
export function generateBoxColors(seed) {
  const colors = generateUniqueColors(seed, 2, 75, 53);
  return { base: colors[0], lid: colors[1] };
}

export function lightenColor(color, percent = 20) {
  const hsl = color.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/);
  if (!hsl) return color;
  let h = Number(hsl[1]);
  let s = Number(hsl[2]);
  let l = Number(hsl[3]);
  l = Math.min(l + percent, 95);
  return `hsl(${h}, ${s}%, ${l}%)`;
}
