import React, { useEffect, useState } from "react";
import Hammer from "./Hammer";

function slideTokens(hash, size) {
  let tokens = [];
  if (!hash || size < 1) return tokens;

  const cleanHash = hash.trim().toLowerCase();

  // For debugging - let's log the calculation
  console.log(`Hash length: ${cleanHash.length}, Token size: ${size}`);

  // Handle case where token size is larger than hash length
  if (size > cleanHash.length) {
    console.log(
      `Token size (${size}) is larger than hash length (${cleanHash.length})`
    );
    console.log(`Padding hash with zeros or showing partial token`);

    // Option 1: Show the entire hash as one token (even if smaller than requested size)
    if (cleanHash.length > 0) {
      tokens.push(cleanHash);
      console.log(`Generated 1 partial token: ${cleanHash}`);
    }
    return tokens;
  }

  console.log(`Loop will go from 0 to ${cleanHash.length - size}`);

  for (let i = 0; i <= cleanHash.length - size; i++) {
    tokens.push(cleanHash.slice(i, i + size));
  }

  console.log(`Generated ${tokens.length} tokens:`, tokens);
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

const HammerVisualizer = ({ hash, tokenSize }) => {
  const [visibleHammers, setVisibleHammers] = useState(new Set());
  const tokens = slideTokens(hash, tokenSize);

  useEffect(() => {
    // Clear previous hammers
    setVisibleHammers(new Set());

    // Only proceed if we have tokens
    if (tokens.length > 0) {
      console.log(`Setting up animation for ${tokens.length} hammers`);

      // Add each hammer with staggered animation
      tokens.forEach((_, index) => {
        setTimeout(() => {
          setVisibleHammers((prev) => {
            const newSet = new Set([...prev, index]);
            console.log(
              `Making hammer ${index} visible. Total visible: ${newSet.size}`
            );
            return newSet;
          });
        }, index * 100); // Increased delay for better visibility
      });
    }
  }, [hash, tokenSize, tokens.length]); // Added tokens.length to dependencies

  // Early return with debug info
  if (!hash) {
    return (
      <div className="w-full max-w-screen-xl mt-10 pb-8 relative z-10">
        <div className="text-center text-gray-400">
          Enter a hash to see hammer visualizations
        </div>
      </div>
    );
  }

  if (tokens.length === 0) {
    return (
      <div className="w-full max-w-screen-xl mt-10 pb-8 relative z-10">
        <div className="text-center text-red-400">
          No tokens generated. Hash: "{hash}", Token size: {tokenSize}
        </div>
      </div>
    );
  }

  // Determine columns based on tokenSize and token count
  let columns;
  if (tokenSize > 38) {
    columns = Math.min(tokens.length, 2); // Never more than 2, but could be 1
  } else {
    columns = "auto-fit";
  }

  return (
    <div className="w-full max-w-screen-xl mt-10 pb-8 relative z-10">
      {/* Debug info - remove in production */}
      <div className="mb-4 text-center text-sm text-gray-400">
        Hash length: {hash.length} | Token size: {tokenSize} | Tokens generated:{" "}
        {tokens.length} | Visible: {visibleHammers.size}
        {hash.length < 64 && (
          <div className="text-yellow-400 mt-1">
            ⚠️ Hash is {64 - hash.length} character
            {64 - hash.length !== 1 ? "s" : ""} short of standard 64-char length
          </div>
        )}
      </div>

      <div
        className="grid gap-x-4 gap-y-8 justify-center"
        style={{
          gridTemplateColumns:
            typeof columns === "number"
              ? `repeat(${columns}, minmax(0, 1fr))`
              : "repeat(auto-fit, minmax(200px, 1fr))",
        }}
      >
        {tokens.map((token, i) => (
          <Hammer
            key={`${token}-${i}-${tokenSize}`} // More unique key
            token={token}
            color={getColorForToken(token, i)}
            tokenSize={tokenSize}
            index={i}
            isVisible={visibleHammers.has(i)}
          />
        ))}
      </div>

      {/* Additional info for large tokens */}
      {tokenSize > 60 && (
        <div className="mt-6 text-center text-orange-400 font-semibold">
          Large token size ({tokenSize}): Showing {tokens.length} hammer
          {tokens.length !== 1 ? "s" : ""}
        </div>
      )}
    </div>
  );
};

export default HammerVisualizer;


