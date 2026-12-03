import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TsoolBackground } from "../components/TsoolBackground";
import { PresenterFrame } from "../components/PresenterFrame";
import { TsoolIsotype } from "../components/TsoolIsotype";
import { TSOOL_COLORS, TSOOL_FONTS, TSOOL_SPRINGS } from "../design/tokens";

export const Scene06Outro: React.FC<{ startFromFrame?: number }> = ({
  startFromFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = TSOOL_COLORS.abisal;

  // 0..2.8s (frames 0..84): Presenter full -> crossfade to final brand card
  const reveal = spring({
    frame: Math.max(0, frame - 72),
    fps,
    config: TSOOL_SPRINGS.smooth,
  });

  const camOpacity = interpolate(reveal, [0, 0.6], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <TsoolBackground mode="abisal" />

      {/* Presenter closing phrase */}
      <div
        style={{
          position: "absolute",
          inset: "54px 64px 124px 64px",
          opacity: camOpacity,
        }}
      >
        <PresenterFrame
          mode="abisal"
          layout="full"
          startFromFrame={startFromFrame}
          label="Tsool Becas · Equipo Munin"
        />
      </div>

      {/* Final Tsool Brand Reveal */}
      <AbsoluteFill
        style={{
          opacity: reveal,
          transform: `scale(${0.95 + reveal * 0.05})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 120px 130px",
          textAlign: "center",
          gap: 22,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            padding: "18px 34px",
            borderRadius: 28,
            backgroundColor: c.surface,
            border: `1.5px solid ${c.jade}`,
            boxShadow: "0 24px 70px rgba(0, 0, 0, 0.55)",
          }}
        >
          <TsoolIsotype size={74} animate={false} />
          <div style={{ textAlign: "left" }}>
            <div
              style={{
                fontFamily: TSOOL_FONTS.display,
                fontSize: 52,
                fontWeight: 700,
                color: c.ink,
                lineHeight: 1,
                wordSpacing: "0.08em",
              }}
            >
              Tsool Becas
            </div>
            <div
              style={{
                fontFamily: TSOOL_FONTS.mono,
                fontSize: 15,
                color: c.jade,
                marginTop: 6,
                letterSpacing: "0.08em",
              }}
            >
              ORDENAR LA INFORMACIÓN ES ABRIR EL FUTURO
            </div>
          </div>
          <Img
            src={staticFile("assets/logo_tsool.png")}
            style={{
              height: 76,
              width: "auto",
              borderRadius: 12,
              backgroundColor: "#F5F1E6",
              padding: 6,
              marginLeft: 10,
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            fontFamily: TSOOL_FONTS.mono,
            fontSize: 15,
            color: c.muted,
          }}
        >
          <span>EQUIPO MUNIN · UADY</span>
          <span style={{ color: c.ochre }}>•</span>
          <span>SURESTE INNOVA 2026</span>
          <span style={{ color: c.ochre }}>•</span>
          <span>TRL 3–4 · LFPDPPP · 100% GRATUITO</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
