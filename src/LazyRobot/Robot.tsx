import React from "react";
import { useCurrentFrame } from "remotion";

export const Robot: React.FC = () => {
  const frame = useCurrentFrame();

  const bounce = Math.sin(frame / 8) * 8;
  const armMove = Math.sin(frame / 10) * 20;
  const headTilt = Math.sin(frame / 20) * 8;

  const eyeScale = frame % 100 < 8 ? 0.15 : 1;

  return (
    <div
      style={{
        width: 400,
        height: 500,
        position: "relative",
        transform: `translateY(${bounce}px)`,
      }}
    >
      <svg viewBox="0 0 400 500" width="100%" height="100%">

        {/* Antenna */}
        <line
          x1="200"
          y1="50"
          x2="200"
          y2="10"
          stroke="#555"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="200" cy="10" r="15" fill="#ffcc44" />

        {/* Head */}
        <g transform={`rotate(${headTilt} 200 145)`}>
          <rect
            x="85"
            y="55"
            width="230"
            height="180"
            rx="45"
            fill="#b9c7d9"
            stroke="#526477"
            strokeWidth="8"
          />

          {/* Eyes */}
          <ellipse
            cx="150"
            cy="130"
            rx="20"
            ry={25 * eyeScale}
            fill="#26394d"
          />
          <ellipse
            cx="250"
            cy="130"
            rx="20"
            ry={25 * eyeScale}
            fill="#26394d"
          />

          {/* Smile */}
          <path
            d="M165 180 Q200 205 235 180"
            fill="none"
            stroke="#26394d"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>

        {/* Body */}
        <rect
          x="110"
          y="250"
          width="180"
          height="150"
          rx="35"
          fill="#829bb5"
          stroke="#526477"
          strokeWidth="8"
        />

        <circle cx="200" cy="320" r="25" fill="#ffcc44" />

        {/* Left arm */}
        <g transform={`rotate(${armMove} 110 280)`}>
          <path
            d="M110 280 L55 335"
            stroke="#526477"
            strokeWidth="18"
            strokeLinecap="round"
          />
        </g>

        {/* Right arm */}
        <g transform={`rotate(${-armMove} 290 280)`}>
          <path
            d="M290 280 L345 335"
            stroke="#526477"
            strokeWidth="18"
            strokeLinecap="round"
          />
        </g>

        {/* Legs */}
        <path
          d="M155 400 L145 460"
          stroke="#526477"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M245 400 L255 460"
          stroke="#526477"
          strokeWidth="22"
          strokeLinecap="round"
        />

        {/* Feet */}
        <ellipse cx="135" cy="465" rx="35" ry="15" fill="#526477" />
        <ellipse cx="265" cy="465" rx="35" ry="15" fill="#526477" />

      </svg>
    </div>
  );
};