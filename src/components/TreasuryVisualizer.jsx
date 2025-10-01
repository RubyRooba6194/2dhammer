import React from "react";
import TreasuryBox from "./TreasuryBox";

function slideTokens(hash, size) {
  let tokens = [];
  if (!hash || size < 1) return tokens;
  const cleanHash = hash.trim().toLowerCase();
  for (let i = 0; i <= cleanHash.length - size; i++) {
    tokens.push(cleanHash.slice(i, i + size));
  }
  return tokens;
}

function getColorForToken(token, index) {
  let hash = 0;
  const combined = token + index.toString();
  for (let i = 0; i < combined.length; i++) {
    hash = combined.charCodeAt(i) + ((hash << 5) - hash);
    hash = hash & hash;
  }
  const goldenRatio = 0.618033988749895;
  const hue = Math.abs(hash * goldenRatio) % 360;
  const saturation = 75 + (Math.abs(hash) % 25);
  const lightness = 45 + (Math.abs(hash >> 8) % 20);
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

const TreasuryVisualizer = ({ hash, tokenSize }) => {
  const tokens = slideTokens(hash, tokenSize);

  if (!hash || tokens.length === 0) return null;

  return (
    <div className="w-full max-w-screen-xl mt-10 pb-8 relative z-10">
      <div
        className="grid gap-6 justify-center"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))" }}
      >
        {tokens.map((token, i) => (
          <TreasuryBox
            key={`${token}-${i}`}
            token={token}
            color={getColorForToken(token, i)}
          />
        ))}
      </div>
    </div>
  );
};

export default TreasuryVisualizer;
