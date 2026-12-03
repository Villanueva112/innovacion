import React from "react";
import {
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TSOOL_COLORS, TSOOL_FONTS, TSOOL_SPRINGS } from "../design/tokens";
import timeline from "../data/timeline.json";

export interface DemoFlowSpec {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  durationSec: number;
  fallbackImage: string;
  secondaryImage?: string;
}

export const DeviceStage: React.FC<{
  activeFlow: DemoFlowSpec;
  localFlowFrame: number;
}> = ({ activeFlow, localFlowFrame }) => {
  const { fps } = useVideoConfig();
  const c = TSOOL_COLORS.caliza;

  const enter = spring({
    frame: localFlowFrame,
    fps,
    config: TSOOL_SPRINGS.smooth,
  });

  const panScale = interpolate(
    localFlowFrame,
    [0, activeFlow.durationSec * fps],
    [1.0, 1.045],
    { extrapolateRight: "clamp" }
  );

  const desktopVideoSrc = `recordings/${activeFlow.id}_desktop.mp4`;
  const mobileVideoSrc = `recordings/${activeFlow.id}_mobile.mp4`;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Desktop minimalist browser frame */}
      <div
        style={{
          width: "84%",
          height: 670,
          backgroundColor: "#FFFFFF",
          borderRadius: 20,
          border: `1.5px solid ${c.lineStrong}`,
          boxShadow: "0 26px 64px rgba(14, 50, 56, 0.14)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
          opacity: enter,
        }}
      >
        {/* Browser chrome bar */}
        <div
          style={{
            height: 40,
            backgroundColor: "#ECE6D8",
            borderBottom: `1px solid ${c.line}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 16px",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", gap: 7 }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#D97757" }} />
            <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#D4932A" }} />
            <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#1F634D" }} />
          </div>
          <div
            style={{
              padding: "4px 16px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              border: `1px solid ${c.line}`,
              fontFamily: TSOOL_FONTS.mono,
              fontSize: 12,
              color: c.muted,
            }}
          >
            tsool-becas.mx · Prototipo Navegable TRL 3–4
          </div>
          <div
            style={{
              fontFamily: TSOOL_FONTS.mono,
              fontSize: 12,
              fontWeight: 600,
              color: c.jade,
            }}
          >
            &lt; 115 KB
          </div>
        </div>

        {/* Viewport content */}
        <div style={{ flex: 1, position: "relative", overflow: "hidden", backgroundColor: "#F5F1E6" }}>
          {timeline.hasRecordings ? (
            <OffthreadVideo
              src={staticFile(desktopVideoSrc)}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <Img
              src={staticFile(activeFlow.fallbackImage)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top center",
                transform: `scale(${panScale})`,
              }}
            />
          )}
        </div>
      </div>

      {/* Floating 2.5D Mobile Phone Frame */}
      <div
        style={{
          position: "absolute",
          right: 12,
          bottom: 14,
          width: 286,
          height: 576,
          borderRadius: 36,
          padding: 10,
          backgroundColor: "#0E3238",
          border: "2px solid rgba(124, 230, 194, 0.35)",
          boxShadow: "0 30px 60px rgba(7, 23, 27, 0.35)",
          transform: `translateY(${interpolate(enter, [0, 1], [34, 0])}px)`,
          opacity: enter,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Dynamic pill */}
        <div
          style={{
            width: 74,
            height: 16,
            borderRadius: 999,
            backgroundColor: "#07171B",
            margin: "2px auto 8px",
            flexShrink: 0,
          }}
        />
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            overflow: "hidden",
            backgroundColor: "#F5F1E6",
          }}
        >
          {timeline.hasRecordings ? (
            <OffthreadVideo
              src={staticFile(mobileVideoSrc)}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <Img
              src={staticFile(activeFlow.secondaryImage || activeFlow.fallbackImage)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top center",
                transform: `scale(${panScale})`,
              }}
            />
          )}
        </div>
        <div
          style={{
            textAlign: "center",
            paddingTop: 6,
            fontFamily: TSOOL_FONTS.mono,
            fontSize: 11,
            color: "#7CE6C2",
          }}
        >
          MOBILE-FIRST · 390px
        </div>
      </div>
    </div>
  );
};
