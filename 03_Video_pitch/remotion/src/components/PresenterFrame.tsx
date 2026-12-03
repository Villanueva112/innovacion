import React from "react";
import {
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TSOOL_COLORS, TSOOL_FONTS, TSOOL_SPRINGS, TsoolThemeMode } from "../design/tokens";
import timeline from "../data/timeline.json";

export type PresenterLayoutMode = "full" | "split" | "pip";

export const PresenterFrame: React.FC<{
  mode: TsoolThemeMode;
  layout: PresenterLayoutMode;
  startFromFrame?: number;
  style?: React.CSSProperties;
  label?: string;
}> = ({
  mode,
  layout,
  startFromFrame = 0,
  style,
  label = "Vocero · Equipo Munin (UADY)",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = TSOOL_COLORS[mode];

  const entrance = spring({
    frame,
    fps,
    config: TSOOL_SPRINGS.smooth,
  });

  const isPip = layout === "pip";
  const isFull = layout === "full";

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: isFull ? 24 : isPip ? 20 : 22,
        overflow: "hidden",
        backgroundColor: mode === "abisal" ? "#0B1E24" : "#E6E0D1",
        border: `1.5px solid ${isPip ? c.jade : c.lineStrong}`,
        boxShadow:
          mode === "abisal"
            ? "0 24px 60px rgba(0, 0, 0, 0.55)"
            : "0 22px 52px rgba(14, 50, 56, 0.16)",
        transform: `scale(${0.96 + entrance * 0.04})`,
        opacity: entrance,
        ...style,
      }}
    >
      {timeline.hasPresenterVideo ? (
        <OffthreadVideo
          src={staticFile(timeline.presenterSrc)}
          startFrom={startFromFrame}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 22%",
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: isPip ? 16 : 36,
            background:
              mode === "abisal"
                ? "linear-gradient(155deg, #0D2329 0%, #07171B 100%)"
                : "linear-gradient(155deg, #FFFFFF 0%, #ECE6D8 100%)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: isPip ? 58 : 112,
              height: isPip ? 58 : 112,
              borderRadius: "50%",
              border: `2px dashed ${c.jade}`,
              backgroundColor: c.jadeSoft,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: isPip ? 10 : 18,
              color: c.jade,
              fontFamily: TSOOL_FONTS.mono,
              fontSize: isPip ? 18 : 28,
              fontWeight: 600,
            }}
          >
            CAM
          </div>
          <div
            style={{
              fontFamily: TSOOL_FONTS.display,
              fontSize: isPip ? 15 : 26,
              fontWeight: 600,
              color: c.ink,
              marginBottom: 6,
            }}
          >
            Espacio de Cámara ({layout.toUpperCase()})
          </div>
          {!isPip && (
            <div
              style={{
                fontFamily: TSOOL_FONTS.sans,
                fontSize: 16,
                color: c.muted,
                maxWidth: 420,
                lineHeight: 1.45,
              }}
            >
              En Fase 2 aquí se integra automáticamente tu grabación real de{" "}
              <code style={{ color: c.jade }}>presentador.mp4</code> sincronizada a
              tu voz.
            </div>
          )}
        </div>
      )}

      {/* Clean lower-third badge */}
      {!isPip && (
        <div
          style={{
            position: "absolute",
            left: 18,
            bottom: 18,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 14px",
            borderRadius: 999,
            backgroundColor: c.glass,
            border: `1px solid ${c.line}`,
            backdropFilter: "blur(8px)",
            fontFamily: TSOOL_FONTS.mono,
            fontSize: 13,
            fontWeight: 500,
            color: c.ink,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: c.jade,
            }}
          />
          {label}
        </div>
      )}
    </div>
  );
};
