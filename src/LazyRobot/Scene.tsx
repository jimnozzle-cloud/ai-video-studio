import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { Robot } from "./Robot";

export const LazyRobotScene: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [0, 20],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  const scale = interpolate(
    frame,
    [0, 30],
    [0.7, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #172554, #312e81, #111827)",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >
      {/* Background decoration */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: "white",
            left: `${(i * 37) % 100}%`,
            top: `${(i * 19) % 100}%`,
            opacity: 0.4,
          }}
        />
      ))}

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 180,
          color: "#facc15",
          fontSize: 65,
          fontWeight: 900,
          letterSpacing: 5,
          opacity,
        }}
      >
        LAZY ROBOT
      </div>

      {/* Robot */}
      <div
        style={{
          transform: `scale(${scale})`,
          opacity,
          marginTop: 100,
        }}
      >
        <Robot />
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          bottom: 250,
          color: "white",
          fontSize: 38,
          fontWeight: "bold",
        }}
      >
        "I need more energy..."
      </div>
    </AbsoluteFill>
  );
};