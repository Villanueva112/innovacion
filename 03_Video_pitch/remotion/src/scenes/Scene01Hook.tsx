import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TsoolBackground } from "../components/TsoolBackground";
import { PresenterFrame } from "../components/PresenterFrame";
import { StatCard } from "../components/StatCard";
import { TSOOL_COLORS, TSOOL_FONTS, TSOOL_SPRINGS } from "../design/tokens";

export const Scene01Hook: React.FC<{ startFromFrame?: number }> = ({
  startFromFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = TSOOL_COLORS.abisal;

  // Transition quickly from Full to Split at ~2.2s (frame 65) so 720p@15fps full-screen is super brief & punchy
  const splitProgress = spring({
    frame: Math.max(0, frame - 65),
    fps,
    config: TSOOL_SPRINGS.smooth,
  });

  const camWidthPct = interpolate(splitProgress, [0, 1], [100, 42]);
  const panelOpacity = interpolate(splitProgress, [0.15, 0.85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <TsoolBackground mode="abisal" />

      <div
        style={{
          position: "absolute",
          inset: "48px 64px 136px 64px",
          display: "flex",
          gap: 36,
          alignItems: "stretch",
        }}
      >
        {/* Presenter */}
        <div
          style={{
            width: `${camWidthPct}%`,
            height: "100%",
            flexShrink: 0,
          }}
        >
          <PresenterFrame
            mode="abisal"
            layout={splitProgress < 0.3 ? "full" : "split"}
            startFromFrame={startFromFrame}
          />
        </div>

        {/* Hook Data Panel */}
        {splitProgress > 0.05 && (
          <div
            style={{
              flex: 1,
              opacity: panelOpacity,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignSelf: "flex-start",
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: c.ochreSoft,
                border: `1px solid rgba(229, 169, 60, 0.35)`,
                color: c.ochre,
                fontFamily: TSOOL_FONTS.mono,
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.06em",
              }}
            >
              SURESTE DE MÉXICO · EDUCACIÓN SUPERIOR
            </div>

            <h1
              style={{
                margin: 0,
                fontFamily: TSOOL_FONTS.display,
                fontSize: 48,
                lineHeight: 1.08,
                fontWeight: 600,
                color: c.ink,
              }}
            >
              El apoyo existe.{" "}
              <span style={{ color: c.jade }}>El caos informativo</span> lo oculta.
            </h1>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginTop: 4,
              }}
            >
              <StatCard
                mode="abisal"
                label="MATRÍCULA REGIONAL"
                value="416,000+"
                detail="Universitarios en los 5 estados del sureste (SEP, 2024)"
                accent="jade"
                delayFrames={80}
              />
              <StatCard
                mode="abisal"
                label="DESERCIÓN ANUAL"
                value="~30,000"
                detail="Jóvenes que abandonan al año · Tasa 7.1% (SEP, 2024)"
                accent="danger"
                delayFrames={110}
              />
            </div>

            <StatCard
              mode="abisal"
              label="VULNERABILIDAD SOCIOECONÓMICA"
              value="Hasta 65.96%"
              detail="Pobreza multidimensional en Chiapas (CONEVAL) y alta dependencia de manutención"
              accent="ochre"
              delayFrames={150}
            />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
