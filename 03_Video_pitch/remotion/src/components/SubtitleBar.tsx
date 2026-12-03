import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TSOOL_COLORS, TSOOL_FONTS, TsoolThemeMode } from "../design/tokens";
import timeline from "../data/timeline.json";

function renderHighlightedText(
  text: string,
  highlights: string[],
  highlightColor: string
): React.ReactNode {
  if (!highlights || highlights.length === 0) return text;
  const escaped = highlights.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, i) => {
    const isMatch = highlights.some((h) => h.toLowerCase() === part.toLowerCase());
    if (!isMatch) return <React.Fragment key={i}>{part}</React.Fragment>;
    return (
      <span
        key={i}
        style={{
          color: highlightColor,
          fontWeight: 700,
        }}
      >
        {part}
      </span>
    );
  });
}

export const SubtitleBar: React.FC<{ activeTheme: TsoolThemeMode }> = ({
  activeTheme,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const cue = timeline.subtitles.find(
    (s) => sec >= s.startSec && sec <= s.endSec
  );
  if (!cue) return null;

  const c = TSOOL_COLORS[activeTheme];
  const fadeIn = interpolate(sec, [cue.startSec, cue.startSec + 0.16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(sec, [cue.endSec - 0.16, cue.endSec], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 22,
        display: "flex",
        justifyContent: "center",
        padding: "0 140px",
        pointerEvents: "none",
        zIndex: 50,
        opacity,
        transform: `translateY(${(1 - opacity) * 8}px)`,
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          padding: "10px 22px",
          borderRadius: 14,
          backgroundColor:
            activeTheme === "abisal"
              ? "rgba(7, 23, 27, 0.90)"
              : "rgba(14, 50, 56, 0.92)",
          border: `1px solid ${
            activeTheme === "abisal"
              ? "rgba(124, 230, 194, 0.25)"
              : "rgba(245, 241, 230, 0.2)"
          }`,
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.28)",
          textAlign: "center",
          fontFamily: TSOOL_FONTS.sans,
          fontSize: 23,
          lineHeight: 1.28,
          fontWeight: 500,
          color: "#F2EFE6",
        }}
      >
        {renderHighlightedText(
          cue.text,
          cue.highlights,
          "#7CE6C2"
        )}
      </div>
    </div>
  );
};
