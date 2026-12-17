import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";

const COLORS = {
  background: "#F1F5F9",
  blue: "#2563EB",
  dark: "#172554",
  green: "#16A34A",
  orange: "#F97316",
  white: "#FFFFFF",
};

const Text: React.FC<{ children: React.ReactNode; size?: number }> = ({
  children,
  size = 55,
}) => (
  <div
    style={{
      fontSize: size,
      fontWeight: 900,
      color: COLORS.dark,
      textAlign: "center",
      lineHeight: 1.15,
      padding: 25,
      maxWidth: 950,
    }}
  >
    {children}
  </div>
);

const Engineer: React.FC<{ x?: number; y?: number }> = ({
  x = 0,
  y = 0,
}) => (
  <g transform={`translate(${x} ${y})`}>
    {/* Legs */}
    <path d="M-20 100 L-30 175 L-55 180" stroke="#1E293B" strokeWidth="18" fill="none" strokeLinecap="round" />
    <path d="M20 100 L35 175 L60 180" stroke="#1E293B" strokeWidth="18" fill="none" strokeLinecap="round" />

    {/* Body */}
    <rect x="-45" y="10" width="90" height="105" rx="25" fill="#F97316" />

    {/* Arms */}
    <path d="M-40 35 L-85 90" stroke="#F2B88A" strokeWidth="18" strokeLinecap="round" />
    <path d="M40 35 L85 85" stroke="#F2B88A" strokeWidth="18" strokeLinecap="round" />

    {/* Head */}
    <circle cx="0" cy="-25" r="48" fill="#F2B88A" />

    {/* Helmet */}
    <path d="M-50 -30 Q-50 -95 0 -95 Q50 -95 50 -30 Z" fill="#FACC15" />
    <rect x="-57" y="-35" width="114" height="12" rx="6" fill="#CA8A04" />

    {/* Face */}
    <circle cx="-16" cy="-25" r="5" fill="#172554" />
    <circle cx="16" cy="-25" r="5" fill="#172554" />
    <path d="M-13 -5 Q0 8 13 -5" stroke="#172554" strokeWidth="4" fill="none" />
  </g>
);

const Cow: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <ellipse cx="0" cy="0" rx="65" ry="40" fill="white" stroke="#334155" strokeWidth="5" />
    <circle cx="58" cy="-15" r="28" fill="white" stroke="#334155" strokeWidth="5" />
    <ellipse cx="70" cy="-2" rx="18" ry="12" fill="#F2B88A" />
    <circle cx="50" cy="-20" r="4" fill="#172554" />
    <path d="M-35 30 L-40 85 M20 30 L25 85" stroke="#334155" strokeWidth="10" />
    <path d="M-55 -20 Q-90 -45 -80 -70" stroke="#334155" strokeWidth="6" fill="none" />
    <ellipse cx="-20" cy="-8" rx="20" ry="13" fill="#334155" />
    <ellipse cx="25" cy="8" rx="15" ry="10" fill="#334155" />
  </g>
);

const Pipe: React.FC<{ flexible?: boolean; burst?: boolean }> = ({
  flexible = false,
  burst = false,
}) => (
  <svg viewBox="0 0 900 300" width="100%" height="100%">
    {flexible ? (
      <>
        <path
          d="M50 150 L180 150 Q220 150 220 90 L220 70 Q220 30 270 30 L400 30 Q450 30 450 90 L450 210 Q450 270 500 270 L650 270 Q700 270 700 210 L700 150 L850 150"
          fill="none"
          stroke="#64748B"
          strokeWidth="55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M50 150 L180 150 Q220 150 220 90 L220 70 Q220 30 270 30 L400 30 Q450 30 450 90 L450 210 Q450 270 500 270 L650 270 Q700 270 700 210 L700 150 L850 150"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="38"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ) : (
      <>
        <path d="M50 150 H850" stroke="#64748B" strokeWidth="65" strokeLinecap="round" />
        <path d="M50 150 H850" stroke="#38BDF8" strokeWidth="45" strokeLinecap="round" />
      </>
    )}

    {/* Pipe joints */}
    {[180, 400, 650].map((x) => (
      <g key={x}>
        <rect x={x - 10} y="115" width="20" height="70" rx="5" fill="#CBD5E1" />
      </g>
    ))}

    {burst && (
      <g transform="translate(450 150)">
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={i}
            d="M0 0 L0 -100"
            stroke="#F97316"
            strokeWidth="9"
            transform={`rotate(${i * 30})`}
          />
        ))}
      </g>
    )}
  </svg>
);

const Scene: React.FC<{
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}> = ({ title, subtitle, children }) => (
  <AbsoluteFill
    style={{
      background: COLORS.background,
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial, sans-serif",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 100,
        width: "100%",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Text>{title}</Text>
    </div>

    <div
      style={{
        position: "absolute",
        top: 350,
        width: "100%",
        height: 650,
      }}
    >
      {children}
    </div>

    <div
      style={{
        position: "absolute",
        bottom: 180,
        width: "90%",
        textAlign: "center",
        fontSize: 34,
        fontWeight: 700,
        color: "#475569",
      }}
    >
      {subtitle}
    </div>
  </AbsoluteFill>
);

export const PipelineExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14 },
  });

  const scene = Math.floor(frame / (10 * fps));

  const progress = interpolate(
    frame % (10 * fps),
    [0, 20],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  const scenes = [
    {
      title: "WHY STRAIGHT PIPELINES DON'T WORK",
      subtitle: "Real-world systems are rarely that simple.",
    },
    {
      title: "THE STRAIGHT PIPELINE",
      subtitle: "Everything looks simple when the path is straight.",
    },
    {
      title: "BUT REAL LIFE IS DIFFERENT",
      subtitle: "Obstacles and unexpected changes appear.",
    },
    {
      title: "A RIGID SYSTEM STRUGGLES",
      subtitle: "A system without flexibility cannot adapt easily.",
    },
    {
      title: "FLEXIBILITY CHANGES EVERYTHING",
      subtitle: "Flexible paths can adapt to changing conditions.",
    },
    {
      title: "BUILD FOR THE REAL WORLD",
      subtitle: "Good systems are designed to handle change.",
    },
  ];

  const current = scenes[Math.min(scene, scenes.length - 1)];

  return (
    <AbsoluteFill
      style={{
        background: COLORS.background,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 90,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          transform: `scale(${entrance})`,
        }}
      >
        <Text size={scene === 0 ? 58 : 65}>{current.title}</Text>
      </div>

      {/* Scene 1: Introduction */}
      {scene === 0 && (
        <AbsoluteFill
          style={{ justifyContent: "center", alignItems: "center" }}
        >
          <svg viewBox="0 0 900 500" width="90%">
            <Pipe />
            <g transform="translate(450 260)">
              <Engineer />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* Scene 2: Straight pipeline */}
      {scene === 1 && (
        <AbsoluteFill
          style={{ justifyContent: "center", alignItems: "center" }}
        >
          <div style={{ width: "95%", height: 350 }}>
            <Pipe />
          </div>
          <div
            style={{
              position: "absolute",
              top: "65%",
              fontSize: 32,
              fontWeight: 900,
              color: COLORS.green,
            }}
          >
            SIMPLE AND STRAIGHT
          </div>
        </AbsoluteFill>
      )}

      {/* Scene 3: Obstacles */}
      {scene === 2 && (
        <AbsoluteFill
          style={{ justifyContent: "center", alignItems: "center" }}
        >
          <svg viewBox="0 0 900 500" width="95%">
            <path d="M50 250 H850" stroke="#64748B" strokeWidth="60" />
            <path d="M50 250 H850" stroke="#38BDF8" strokeWidth="40" />
            <rect x="390" y="150" width="110" height="200" rx="15" fill="#F97316" />
            <path d="M390 150 L500 350 M500 150 L390 350" stroke="white" strokeWidth="12" />
            <g transform="translate(180 100) scale(.65)">
              <Engineer />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* Scene 4: Rigid system */}
      {scene === 3 && (
        <AbsoluteFill
          style={{ justifyContent: "center", alignItems: "center" }}
        >
          <svg viewBox="0 0 900 500" width="95%">
            <path
              d="M50 250 H390 L450 150 L510 250 H850"
              stroke="#64748B"
              strokeWidth="60"
              fill="none"
            />
            <path
              d="M50 250 H390 L450 150 L510 250 H850"
              stroke="#38BDF8"
              strokeWidth="40"
              fill="none"
            />
            <path d="M420 100 L480 160 M480 100 L420 160" stroke="#EF4444" strokeWidth="15" />
            <g transform="translate(700 120) scale(.6)">
              <Engineer />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* Scene 5: Flexible pipeline */}
      {scene === 4 && (
        <AbsoluteFill
          style={{ justifyContent: "center", alignItems: "center" }}
        >
          <div style={{ width: "100%", height: 400 }}>
            <Pipe flexible />
          </div>
          <div
            style={{
              position: "absolute",
              top: "70%",
              color: COLORS.green,
              fontWeight: 900,
              fontSize: 36,
            }}
          >
            ADAPT • ADJUST • CONTINUE
          </div>
        </AbsoluteFill>
      )}

      {/* Scene 6: Final message */}
      {scene >= 5 && (
        <AbsoluteFill
          style={{ justifyContent: "center", alignItems: "center" }}
        >
          <svg viewBox="0 0 900 500" width="90%">
            <g transform="translate(450 180)">
              <Engineer />
            </g>
            <g transform="translate(450 390) scale(.65)">
              <Cow x={0} />
            </g>
          </svg>
          <div
            style={{
              position: "absolute",
              bottom: 220,
              color: COLORS.green,
              fontSize: 45,
              fontWeight: 900,
            }}
          >
            THINK FLEXIBLY!
          </div>
        </AbsoluteFill>
      )}

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          width: "100%",
          textAlign: "center",
          padding: "0 45px",
          fontSize: 31,
          fontWeight: 700,
          color: "#475569",
          opacity: progress,
        }}
      >
        {current.subtitle}
      </div>

      {/* Progress bar */}
      <div
        style={{
          position: "absolute",
          bottom: 35,
          left: 40,
          right: 40,
          height: 9,
          background: "#CBD5E1",
          borderRadius: 20,
        }}
      >
        <div
          style={{
            width: `${(frame / 1800) * 100}%`,
            height: "100%",
            background: COLORS.blue,
            borderRadius: 20,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};