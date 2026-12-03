import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TSOOL_COLORS, TSOOL_FONTS, TSOOL_SPRINGS, TsoolThemeMode } from "../design/tokens";

export const StatCard: React.FC<{
  mode: TsoolThemeMode;
  value: string;
  label: string;
  detail?: string;
  accent?: "jade" | "ochre" | "danger";
  delayFrames?: number;
}> = ({
  mode,
  value,
  label,
  detail,
  accent = "jade",
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = TSOOL_COLORS[mode];

  const s = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: TSOOL_SPRINGS.snappy,
  });

  const accentColor =
    accent === "ochre" ? c.ochre : accent === "danger" ? c.danger : c.jade;
  const accentSoft =
    accent === "ochre"
      ? c.ochreSoft
      : accent === "danger"
      ? c.dangerSoft
      : c.jadeSoft;

  return (
    <div
      style={{
        backgroundColor: c.surface,
        border: `1px solid ${c.line}`,
        borderRadius: 18,
        padding: "22px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
        opacity: s,
        boxShadow:
          mode === "caliza"
            ? "0 8px 24px rgba(14, 50, 56, 0.06)"
            : "0 12px 30px rgba(0, 0, 0, 0.28)",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignSelf: "flex-start",
          padding: "4px 11px",
          borderRadius: 999,
          backgroundColor: accentSoft,
          color: accentColor,
          fontFamily: TSOOL_FONTS.mono,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.03em",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: TSOOL_FONTS.mono,
          fontVariantNumeric: "tabular-nums",
          fontSize: 44,
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
          color: c.ink,
        }}
      >
        {value}
      </div>
      {detail && (
        <div
          style={{
            fontFamily: TSOOL_FONTS.sans,
            fontSize: 16,
            lineHeight: 1.38,
            color: c.muted,
          }}
        >
          {detail}
        </div>
      )}
    </div>
  );
};
