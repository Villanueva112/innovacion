import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TSOOL_COLORS, TsoolThemeMode } from "../design/tokens";

export const TsoolBackground: React.FC<{
  mode: TsoolThemeMode;
  subtleGlow?: boolean;
}> = ({ mode, subtleGlow = true }) => {
  const frame = useCurrentFrame();
  const c = TSOOL_COLORS[mode];
  const drift = interpolate(frame, [0, 900], [0, 28]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: c.bg,
        overflow: "hidden",
      }}
    >
      {/* Architectural subtle hairline grid */}
      <svg
        width="1920"
        height="1080"
        style={{
          position: "absolute",
          inset: 0,
          opacity: mode === "abisal" ? 0.12 : 0.08,
          transform: `translateY(${-drift * 0.4}px)`,
        }}
      >
        <defs>
          <pattern
            id={`grid-${mode}`}
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 96 0 L 0 0 0 96"
              fill="none"
              stroke={mode === "abisal" ? "#7CE6C2" : "#0E3238"}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="1920" height="1200" fill={`url(#grid-${mode})`} />
      </svg>

      {/* Soft brand atmosphere glow */}
      {subtleGlow && (
        <>
          <div
            style={{
              position: "absolute",
              width: 900,
              height: 900,
              borderRadius: "50%",
              top: -260 + drift,
              right: -200,
              background:
                mode === "abisal"
                  ? "radial-gradient(circle, rgba(124,230,194,0.14) 0%, rgba(7,23,27,0) 70%)"
                  : "radial-gradient(circle, rgba(31,99,77,0.10) 0%, rgba(245,241,230,0) 70%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 700,
              height: 700,
              borderRadius: "50%",
              bottom: -240 - drift * 0.6,
              left: -180,
              background:
                mode === "abisal"
                  ? "radial-gradient(circle, rgba(229,169,60,0.11) 0%, rgba(7,23,27,0) 70%)"
                  : "radial-gradient(circle, rgba(212,147,42,0.10) 0%, rgba(245,241,230,0) 70%)",
              pointerEvents: "none",
            }}
          />
        </>
      )}
    </AbsoluteFill>
  );
};
