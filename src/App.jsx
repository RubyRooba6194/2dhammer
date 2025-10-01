

import React, { useState, useEffect } from "react";
import Hammer from "./components/Hammer";
import TreasuryBox from "./components/TreasuryBox";
import ThreeBackground from "./components/ThreeBackground";
import { slideTokens, getColorForToken } from "./utils/tokenUtils";
import { generateUniqueColors } from "./utils/colorUtils";

export default function App() {
  const [hash, setHash] = useState("");
  const [tokenSize, setTokenSize] = useState(4);
  const [currentView, setCurrentView] = useState("hammers");
  const [visibleItems, setVisibleItems] = useState(new Set());
  const tokens = slideTokens(hash, tokenSize);

  useEffect(() => {
    setVisibleItems(new Set());
    if (tokens.length > 0) {
      tokens.forEach((_, index) => {
        setTimeout(() => {
          setVisibleItems((prev) => new Set([...prev, index]));
        }, index * 100);
      });
    }
  }, [hash, tokenSize, tokens.length, currentView]);

  const renderVisualization = () => {
    if (!hash) {
      return (
        <div className="w-full max-w-screen-xl mt-10 pb-8 relative z-10">
          <div className="text-center text-gray-400 text-lg">
            Enter a hash to see visualizations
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
    let columns;
    if (tokenSize > 38) {
      columns = Math.min(tokens.length, 2);
    } else {
      columns = "auto-fit";
    }
    return (
      <div className="w-full max-w-screen-xl mt-10 pb-8 relative z-10">
        <div className="mb-6 text-center text-sm text-gray-400">
          Hash length: {hash.length} | Token size: {tokenSize} | Tokens
          generated: {tokens.length}
          {hash.length < 64 && (
            <div className="text-yellow-400 mt-1">
              ⚠️ Hash is {64 - hash.length} character
              {64 - hash.length !== 1 ? "s" : ""} short of standard 64-char
              length
            </div>
          )}
        </div>
        <div
          className="grid gap-x-6 gap-y-12 justify-center"
          style={{
            gridTemplateColumns:
              typeof columns === "number"
                ? `repeat(${columns}, minmax(0, 1fr))`
                : currentView === "treasury"
                ? "repeat(auto-fit, minmax(160px, 1fr))"
                : "repeat(auto-fit, minmax(200px, 1fr))",
          }}
        >
          {currentView === "hammers"
            ? tokens.map((token, i) => (
                <Hammer
                  key={`${token}-${i}-${tokenSize}`}
                  token={token}
                  tokenSize={tokenSize}
                  index={i}
                  isVisible={visibleItems.has(i)}
                  colors={generateUniqueColors(token, i)}
                />
              ))
            : tokens.map((token, i) => (
                <TreasuryBox
                  key={`${token}-${i}-${tokenSize}`}
                  token={token}
                  tokenSize={tokenSize}
                  index={i}
                  isVisible={visibleItems.has(i)}
                />
              ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex flex-col items-center px-4 pb-10 relative overflow-hidden">
      <ThreeBackground />
      <div className="relative z-10 w-full flex flex-col items-center">
        <h1 className="text-4xl font-bold mt-8 mb-8 text-center bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
          {currentView === "hammers"
            ? "🔨 Blockchain Hash Hammer Visualizer 🔨"
            : "💎 Blockchain Hash Token Visualizer 💎"}
        </h1>
        <div className="max-w-xl w-full space-y-6 bg-neutral-800/90 backdrop-blur-sm p-6 rounded-lg border border-neutral-700/50 shadow-2xl">
          {/* Hash Input */}
          <div>
            <label className="block mb-2 text-lg font-semibold">
              Enter Hash (without 0x):
            </label>
            <input
              type="text"
              value={hash}
              onChange={(e) =>
                setHash(e.target.value.replace(/[^0-9a-fA-F]/g, ""))
              }
              maxLength={64}
              placeholder="e.g. 17bf469fabe8892a5e92ad4238cca3a62eeb16c4c94d6e7dcb14c8e804ec0188"
              spellCheck="false"
              autoComplete="off"
              className="bg-neutral-900 border border-neutral-700 rounded px-3 py-2 w-full text-lg font-mono focus:border-orange-500 focus:outline-none transition-colors"
            />
          </div>
          {/* Token Size Slider */}
          <div className="flex flex-col">
            <label className="mb-3 text-lg font-semibold">
              Token Size (4 to 64):
            </label>
            <div className="relative">
              <input
                type="range"
                min={4}
                max={64}
                step={1}
                value={tokenSize}
                onChange={(e) => setTokenSize(Number(e.target.value))}
                className="w-full h-2 bg-neutral-700 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #f97316 0%, #f97316 ${
                    ((tokenSize - 4) / (64 - 4)) * 100
                  }%, #374151 ${
                    ((tokenSize - 4) / (64 - 4)) * 100
                  }%, #374151 100%)`,
                }}
              />
            </div>
            <div className="mt-2 text-center text-orange-400 font-mono text-lg font-bold">
              Token Size: {tokenSize}
            </div>
          </div>
          {/* View Toggle Button */}
          <div className="flex justify-center">
            <button
              onClick={() =>
                setCurrentView(
                  currentView === "hammers" ? "treasury" : "hammers"
                )
              }
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 ease-out"
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                boxShadow: "0 8px 25px rgba(102, 126, 234, 0.4)",
              }}
            >
              {currentView === "hammers"
                ? "🏛️ View Treasury Boxes"
                : "🔨 View Hammers"}
            </button>
          </div>
        </div>
        {renderVisualization()}
      </div>
      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #f97316;
          border: 3px solid #fff;
          cursor: pointer;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
          transition: all 0.2s ease;
        }
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 12px rgba(249, 115, 22, 0.4);
        }
        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #f97316;
          border: 3px solid #fff;
          cursor: pointer;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
}
