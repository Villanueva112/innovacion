import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TSOOL_SPRINGS } from "../design/tokens";

export const TsoolIsotype: React.FC<{ size?: number; animate?: boolean }> = ({
  size = 68,
  animate = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = animate
    ? spring({ frame, fps, config: TSOOL_SPRINGS.snappy })
    : 1;
  const dotY = animate ? interpolate(s, [0, 1], [12, 0]) : 0;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      style={{
        transform: `scale(${0.86 + s * 0.14})`,
        opacity: s,
        flexShrink: 0,
      }}
    >
      <rect width="64" height="64" rx="16" fill="#1F634D" />
      <path d="M32 12 14 40h36z" fill="#F5F1E6" />
      <rect x="20" y="34" width="24" height="3.2" rx="1.6" fill="#0E3238" />
      <rect x="24" y="27" width="16" height="3.2" rx="1.6" fill="#0E3238" />
      <circle
        cx="32"
        cy={48 + dotY}
        r="4.2"
        fill="#D4932A"
      />
    </svg>
  );
};
