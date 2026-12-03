import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TSOOL_COLORS, TSOOL_FONTS, TSOOL_SPRINGS } from "../design/tokens";

export const TeamCard: React.FC<{
  initials: string;
  name: string;
  role: string;
  contribution: string;
  delayFrames?: number;
}> = ({ initials, name, role, contribution, delayFrames = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = TSOOL_COLORS.abisal;

  const s = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: TSOOL_SPRINGS.snappy,
  });

  return (
    <div
      style={{
        backgroundColor: c.surface,
        border: `1px solid ${c.line}`,
        borderRadius: 16,
        padding: "16px 18px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        transform: `translateX(${interpolate(s, [0, 1], [32, 0])}px)`,
        opacity: s,
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 12,
          backgroundColor: c.jadeSoft,
          border: `1px solid ${c.jade}`,
          color: c.jade,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: TSOOL_FONTS.mono,
          fontSize: 17,
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {initials}
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontFamily: TSOOL_FONTS.display,
            fontSize: 19,
            fontWeight: 600,
            color: c.ink,
            lineHeight: 1.2,
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontFamily: TSOOL_FONTS.mono,
            fontSize: 13,
            color: c.ochre,
            marginTop: 3,
          }}
        >
          {role}
        </div>
        <div
          style={{
            fontFamily: TSOOL_FONTS.sans,
            fontSize: 14,
            color: c.muted,
            marginTop: 3,
          }}
        >
          {contribution}
        </div>
      </div>
    </div>
  );
};
