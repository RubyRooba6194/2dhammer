
import React, { useRef, useEffect } from "react";
import { generateUniqueColors } from "../utils/colorUtils";

const Hammer = ({ token, tokenSize, index, isVisible }) => {
  const hammerRef = useRef(null);
  const [head, body, handle, claw] = generateUniqueColors(
    token + index,
    4,
    74,
    52
  );

  useEffect(() => {
    if (!isVisible || !hammerRef.current) return;
    hammerRef.current.style.opacity = "0";
    hammerRef.current.style.transform = "translateY(50px) rotate(10deg)";
    setTimeout(() => {
      if (!hammerRef.current) return;
      hammerRef.current.style.transition =
        "all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
      hammerRef.current.style.opacity = "1";
      hammerRef.current.style.transform = "translateY(0) rotate(0)";
    }, index * 100);

    const handleMouseEnter = () => {
      hammerRef.current.style.transform = "translateY(-10px) scale(1.05)";
      hammerRef.current.style.filter =
        "drop-shadow(0 10px 20px rgba(0,0,0,0.3))";
    };
    const handleMouseLeave = () => {
      hammerRef.current.style.transform = "translateY(0) scale(1)";
      hammerRef.current.style.filter =
        "drop-shadow(0 5px 10px rgba(0,0,0,0.2))";
    };

    hammerRef.current.addEventListener("mouseenter", handleMouseEnter);
    hammerRef.current.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      if (hammerRef.current) {
        hammerRef.current.removeEventListener("mouseenter", handleMouseEnter);
        hammerRef.current.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [isVisible, index]);

  const baseHandleLength = 140;
  const baseHeadLength = 50;
  const baseHeadHeight = 25;
  const baseClawLength = 35;
  const scale = Math.min(1 + (tokenSize - 4) * 0.03, 2.5);
  const handleLength = baseHandleLength * scale;
  const headLength = baseHeadLength * scale;
  const headHeight = baseHeadHeight * scale;
  const clawLength = baseClawLength * scale;
  const handleWidth = 10 + tokenSize * 0.2;
  const svgWidth = Math.max(headLength + clawLength + 40, 120);
  const svgHeight = handleLength + headHeight + 60;
  const centerX = svgWidth / 2;
  const headY = 20;
  const handleStartY = headY + headHeight / 2;

  return (
    <div
      ref={hammerRef}
      className="flex flex-col items-center cursor-pointer"
      style={{
        minWidth: svgWidth,
        margin: "0 12px 36px 12px",
        transition: "all 0.3s ease",
        filter: "drop-shadow(0 5px 10px rgba(0,0,0,0.2))",
      }}
    >
      <svg width={svgWidth} height={svgHeight} style={{ display: "block" }}>
        <defs>
          <filter id={`glow-${index}`}>
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient
            id={`handleGrad-${index}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor={handle} />
            <stop offset="100%" stopColor={handle} stopOpacity="0.9" />
          </linearGradient>
          <linearGradient
            id={`headGrad-${index}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor={head} />
            <stop offset="100%" stopColor={head} stopOpacity="0.7" />
          </linearGradient>
          <linearGradient
            id={`bodyGrad-${index}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor={body} />
            <stop offset="100%" stopColor={body} stopOpacity="0.8" />
          </linearGradient>
          <linearGradient
            id={`clawGrad-${index}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor={claw} />
            <stop offset="100%" stopColor={claw} stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <rect
          x={centerX - handleWidth / 2}
          y={handleStartY}
          width={handleWidth}
          height={handleLength}
          rx="5"
          ry="5"
          fill={`url(#handleGrad-${index})`}
          stroke="#fff"
          strokeWidth="2"
        />
        <rect
          x={centerX - headLength / 2}
          y={headY}
          width={headLength}
          height={headHeight}
          rx="3"
          ry="3"
          fill={`url(#headGrad-${index})`}
          stroke="#fff"
          strokeWidth="2"
          filter={`url(#glow-${index})`}
        />
        <path
          d={`M ${centerX - headLength / 2} ${headY + 5}
              Q ${centerX - headLength / 2 - clawLength * 0.3} ${headY - 5}
                ${centerX - headLength / 2 - clawLength * 0.6} ${
            headY + headHeight * 0.3
          }
              Q ${centerX - headLength / 2 - clawLength * 0.8} ${
            headY + headHeight * 0.6
          }
                ${centerX - headLength / 2 - clawLength * 0.4} ${
            headY + headHeight * 0.8
          }
              L ${centerX - headLength / 2 - clawLength * 0.2} ${
            headY + headHeight * 0.9
          }
              Q ${centerX - headLength / 2 - 8} ${headY + headHeight + 2}
                ${centerX - headLength / 2} ${headY + headHeight - 2}
              Z`}
          fill={`url(#clawGrad-${index})`}
          stroke="#fff"
          strokeWidth="2"
          filter={`url(#glow-${index})`}
        />
        <rect
          x={centerX - handleWidth / 2 - 1}
          y={handleStartY - 3}
          width={handleWidth + 2}
          height="8"
          fill={`url(#bodyGrad-${index})`}
          stroke="#fff"
          strokeWidth="1"
          opacity="0.9"
        />
      </svg>
      <span
        className="font-mono text-sm mt-2 break-all text-center px-2"
        style={{
          color: "#E5E7EB",
          textShadow: "0 2px 4px rgba(0,0,0,0.8)",
          fontFamily: "'JetBrains Mono', 'Fira Code', 'Monaco', monospace",
          fontWeight: "500",
          letterSpacing: "0.05em",
          maxWidth: Math.max(svgWidth, 200),
          lineHeight: "1.3",
          wordBreak: "break-all",
          overflowWrap: "break-word",
        }}
        title={token}
      >
        {token}
      </span>
    </div>
  );
};

export default Hammer;
