export function slideTokens(hash, size) {
  let tokens = [];
  if (!hash || size < 1) return tokens;
  const cleanHash = hash.trim().toLowerCase();
  if (size > cleanHash.length) {
    if (cleanHash.length > 0) tokens.push(cleanHash);
    return tokens;
  }
  for (let i = 0; i <= cleanHash.length - size; i++) {
    tokens.push(cleanHash.slice(i, i + size));
  }
  return tokens;
}

export function getColorForToken(token, index) {
  let hash = 0;
  const combined = token + index.toString();
  for (let i = 0; i < combined.length; i++) {
    hash = combined.charCodeAt(i) + ((hash << 5) - hash);
    hash = hash & hash;
  }
  const goldenRatio = 0.618033988749895;
  const hue = Math.abs(hash * goldenRatio) % 360;
  const saturation = 75 + (Math.abs(hash) % 25);
  const lightness = 50 + (Math.abs(hash >> 8) % 20);
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}
