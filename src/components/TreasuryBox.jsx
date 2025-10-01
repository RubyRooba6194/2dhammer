import React, { useRef, useEffect } from "react";
import { generateBoxColors, lightenColor } from "../utils/colorUtils";

const TreasuryBox = ({ token, tokenSize, index, isVisible }) => {
  const boxRef = useRef(null);
  const { base, lid } = generateBoxColors(token + index);
  const baseSize = Math.max(70 + tokenSize * 1.5, 80);

  useEffect(() => {
    if (!isVisible || !boxRef.current) return;
    boxRef.current.style.opacity = "0";
    boxRef.current.style.transform = "translateY(30px) scale(0.8)";
    setTimeout(() => {
      if (!boxRef.current) return;
      boxRef.current.style.transition =
        "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)";
      boxRef.current.style.opacity = "1";
      boxRef.current.style.transform = "translateY(0px) scale(1)";
    }, index * 120);
  }, [isVisible, index]);

  return (
    <div
      ref={boxRef}
      className="relative flex flex-col items-center cursor-pointer group"
      style={{
        width: baseSize,
        height: baseSize + 20,
        margin: "0 16px 40px 16px",
        transition: "all 0.4s ease",
      }}
    >
      <svg
        width={baseSize * 0.75}
        height={baseSize * 0.6}
        viewBox="0 0 60 50"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg group-hover:scale-105 group-hover:-translate-y-1 transition-all duration-300"
        style={{ filter: `drop-shadow(0 4px 12px ${base}40)` }}
      >
        <rect
          x="5"
          y="20"
          width="50"
          height="25"
          rx="7"
          fill={base}
          stroke="#d4af37"
          strokeWidth="2"
        />
        <rect
          x="5"
          y="8"
          width="50"
          height="16"
          rx="8"
          fill={lid}
          stroke="#d4af37"
          strokeWidth="2"
        />
        <rect x="22" y="20" width="4" height="25" fill="#b8860b" />
        <rect x="34" y="20" width="4" height="25" fill="#b8860b" />
        <rect
          x="10"
          y="25"
          width="2"
          height="15"
          fill="#daa520"
          opacity="0.8"
        />
        <rect
          x="48"
          y="25"
          width="2"
          height="15"
          fill="#daa520"
          opacity="0.8"
        />
        <circle
          cx="30"
          cy="32"
          r="6"
          fill="#ffd700"
          stroke="#b8860b"
          strokeWidth="1.5"
        />
        <circle cx="30" cy="32" r="3" fill="#b8860b" />
        <rect x="28" y="29" width="4" height="2" fill="#daa520" />
        <circle cx="30" cy="33" r="1" fill="#8b4513" />
        <rect x="29.5" y="33" width="1" height="2" fill="#8b4513" />
        <rect
          x="7"
          y="10"
          width="46"
          height="3"
          rx="2"
          fill="rgba(255,255,255,0.3)"
        />
      </svg>
      <div
        className="mt-3 px-3 py-2 rounded-lg"
        style={{
          background: "rgba(0,0,0,0.4)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.15)",
          minHeight: "28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          maxWidth: baseSize + 20,
        }}
      >
        <span
          className="font-mono text-xs text-center"
          style={{
            color: "#F9FAFB",
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            fontWeight: "500",
            letterSpacing: "1px",
            wordBreak: "break-all",
            lineHeight: "1.3",
            textShadow: `0 2px 4px rgba(0,0,0,0.8), 0 0 8px ${base}40`,
          }}
          title={token}
        >
          {token}
        </span>
      </div>
    </div>
  );
};

export default TreasuryBox;
