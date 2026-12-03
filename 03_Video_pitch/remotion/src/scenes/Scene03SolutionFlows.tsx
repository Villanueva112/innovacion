import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TsoolBackground } from "../components/TsoolBackground";
import { TsoolIsotype } from "../components/TsoolIsotype";
import { DeviceStage, DemoFlowSpec } from "../components/DeviceStage";
import { PresenterFrame } from "../components/PresenterFrame";
import { TSOOL_COLORS, TSOOL_FONTS, TSOOL_SPRINGS } from "../design/tokens";
import timeline from "../data/timeline.json";

const TECH_PILLS = [
  { tag: "ARQUITECTURA", title: "Monolito Modular Serverless", sub: "Frontend < 300 KB · Carga rápida en 3G" },
  { tag: "CONFIABILIDAD", title: "0% IA / Scraping Riesgoso", sub: "Reglas deterministas + curaduría humana" },
  { tag: "MADUREZ", title: "TRL 3–4 Honesto", sub: "Prototipo navegable validado con 6 casos" },
  { tag: "PROPIEDAD INTELECTUAL", title: "INDAUTOR + Marca IMPI", sub: "Búsqueda MARCIA Clases 41 y 42 (0 colisiones)" },
];

export const Scene03SolutionFlows: React.FC<{ startFromFrame?: number }> = ({
  startFromFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = TSOOL_COLORS.caliza;

  // 0..8.5s (frames 0..255): Brand reveal
  // 8.5..42s (frames 255..1260): Walk through all 5 recorded flow blocks (covering 6 flows)
  // 42..53.5s (frames 1260..1605): Architecture + PI + TRL 3-4 punch
  const isReveal = frame < 240;
  const isTechSummary = frame >= 1260;

  const flows = timeline.demoFlows as DemoFlowSpec[];
  const demoStartFrame = 240;
  const demoTotalFrames = 1260 - demoStartFrame; // 1020 frames (34s)

  const totalConfiguredSec = flows.reduce((acc, f) => acc + f.durationSec, 0);
  let activeFlowIdx = 0;
  let localFlowFrame = 0;

  if (!isReveal && !isTechSummary) {
    const progressRatio = (frame - demoStartFrame) / demoTotalFrames;
    const targetSec = progressRatio * totalConfiguredSec;
    let accumSec = 0;
    for (let i = 0; i < flows.length; i++) {
      if (targetSec <= accumSec + flows[i].durationSec || i === flows.length - 1) {
        activeFlowIdx = i;
        localFlowFrame = Math.max(0, Math.round((targetSec - accumSec) * fps));
        break;
      }
      accumSec += flows[i].durationSec;
    }
  }

  const activeFlow = flows[activeFlowIdx];

  const revealSpring = spring({
    frame,
    fps,
    config: TSOOL_SPRINGS.smooth,
  });

  const techSpring = spring({
    frame: Math.max(0, frame - 1260),
    fps,
    config: TSOOL_SPRINGS.smooth,
  });

  return (
    <AbsoluteFill>
      <TsoolBackground mode="caliza" />

      {/* Top persistent brand + step bar */}
      <div
        style={{
          position: "absolute",
          top: 32,
          left: 64,
          right: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <TsoolIsotype size={46} animate={false} />
          <div>
            <div
              style={{
                fontFamily: TSOOL_FONTS.display,
                fontSize: 24,
                fontWeight: 700,
                color: c.ink,
                lineHeight: 1,
              }}
            >
              Tsool Becas
            </div>
            <div
              style={{
                fontFamily: TSOOL_FONTS.mono,
                fontSize: 12,
                color: c.muted,
                marginTop: 3,
              }}
            >
              DEL MAYA TSOOL: ORDENAR · PONER EN SECUENCIA
            </div>
          </div>
        </div>

        {/* 6-step flow pill bar */}
        <div style={{ display: "flex", gap: 8 }}>
          {[
            "1. Invitado",
            "2. Perfil",
            "3. Filtros",
            "4. Incompatibilidad",
            "5. Checklist",
            "6. Alertas .ics",
          ].map((label, idx) => {
            const highlighted =
              !isReveal &&
              !isTechSummary &&
              ((activeFlowIdx === 0 && (idx === 0 || idx === 1)) ||
                (activeFlowIdx === 1 && idx === 2) ||
                (activeFlowIdx === 2 && idx === 3) ||
                (activeFlowIdx === 3 && idx === 4) ||
                (activeFlowIdx === 4 && idx === 5));
            return (
              <div
                key={label}
                style={{
                  padding: "7px 12px",
                  borderRadius: 999,
                  fontFamily: TSOOL_FONTS.mono,
                  fontSize: 12,
                  fontWeight: 600,
                  backgroundColor: highlighted ? c.jade : c.surface,
                  color: highlighted ? c.jadeInk : c.muted,
                  border: `1px solid ${highlighted ? "transparent" : c.line}`,
                }}
              >
                {label}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      {isReveal ? (
        <div
          style={{
            position: "absolute",
            inset: "110px 64px 128px 64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 48,
          }}
        >
          <div
            style={{
              flex: 1,
              opacity: revealSpring,
              transform: `translateY(${interpolate(revealSpring, [0, 1], [24, 0])}px)`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: c.jadeSoft,
                color: c.jade,
                fontFamily: TSOOL_FONTS.mono,
                fontSize: 13,
                fontWeight: 700,
                marginBottom: 18,
              }}
            >
              INGENIERÍA LIGERA · MOBILE-FIRST &lt; 300 KB
            </div>
            <h1
              style={{
                margin: 0,
                fontFamily: TSOOL_FONTS.display,
                fontSize: 64,
                lineHeight: 1.05,
                color: c.ink,
              }}
            >
              Claridad para cada convocatoria del sureste.
            </h1>
            <p
              style={{
                fontFamily: TSOOL_FONTS.sans,
                fontSize: 22,
                lineHeight: 1.45,
                color: c.muted,
                marginTop: 18,
                maxWidth: 740,
              }}
            >
              Centralización curada por humanos, validación determinista de reglas y
              cero registro obligatorio para empezar.
            </p>
          </div>
          <div
            style={{
              width: 440,
              height: 440,
              borderRadius: 28,
              backgroundColor: c.surface,
              border: `1px solid ${c.line}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 24px 60px rgba(14, 50, 56, 0.10)",
              transform: `scale(${0.9 + revealSpring * 0.1})`,
              opacity: revealSpring,
              padding: 32,
            }}
          >
            <Img
              src={staticFile("assets/logo_tsool.png")}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        </div>
      ) : !isTechSummary ? (
        <div
          style={{
            position: "absolute",
            inset: "106px 64px 120px 64px",
            display: "flex",
            gap: 28,
            alignItems: "stretch",
          }}
        >
          {/* Left column: active flow explainer + PiP presenter */}
          <div
            style={{
              width: 390,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 18,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                backgroundColor: c.surface,
                border: `1px solid ${c.line}`,
                borderRadius: 20,
                padding: "24px 24px",
                boxShadow: "0 12px 32px rgba(14, 50, 56, 0.08)",
              }}
            >
              <div
                style={{
                  fontFamily: TSOOL_FONTS.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: c.jade,
                  marginBottom: 8,
                }}
              >
                DEMO REAL EN VIVO · FLUJO {activeFlow.stepNumber}
              </div>
              <div
                style={{
                  fontFamily: TSOOL_FONTS.display,
                  fontSize: 30,
                  fontWeight: 600,
                  lineHeight: 1.15,
                  color: c.ink,
                }}
              >
                {activeFlow.title}
              </div>
              <div
                style={{
                  fontFamily: TSOOL_FONTS.sans,
                  fontSize: 17,
                  lineHeight: 1.45,
                  color: c.muted,
                  marginTop: 10,
                }}
              >
                {activeFlow.subtitle}
              </div>
            </div>

            {/* PiP Camera */}
            <div style={{ height: 290 }}>
              <PresenterFrame
                mode="caliza"
                layout="pip"
                startFromFrame={startFromFrame + frame}
              />
            </div>
          </div>

          {/* Right column: Dual Desktop + Mobile Stage */}
          <div style={{ flex: 1 }}>
            <DeviceStage
              activeFlow={activeFlow}
              localFlowFrame={localFlowFrame}
            />
          </div>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            inset: "110px 64px 124px 64px",
            display: "flex",
            gap: 32,
            alignItems: "center",
            opacity: techSpring,
            transform: `translateY(${interpolate(techSpring, [0, 1], [20, 0])}px)`,
          }}
        >
          {/* Left: Architecture diagram */}
          <div
            style={{
              width: "54%",
              height: "100%",
              backgroundColor: c.surface,
              border: `1px solid ${c.lineStrong}`,
              borderRadius: 22,
              padding: 18,
              display: "flex",
              flexDirection: "column",
              gap: 10,
              boxShadow: "0 18px 46px rgba(14, 50, 56, 0.10)",
            }}
          >
            <div
              style={{
                fontFamily: TSOOL_FONTS.mono,
                fontSize: 12,
                fontWeight: 700,
                color: c.jade,
              }}
            >
              ANEXO B · ARQUITECTURA SERVERLESS MODULAR
            </div>
            <div style={{ flex: 1, overflow: "hidden", borderRadius: 14 }}>
              <Img
                src={staticFile("assets/anexo_b_arquitectura.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          </div>

          {/* Right: 4 Engineering & PI cards + small PiP */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
            {TECH_PILLS.map((p) => (
              <div
                key={p.tag}
                style={{
                  backgroundColor: c.surface,
                  border: `1px solid ${c.line}`,
                  borderRadius: 16,
                  padding: "16px 20px",
                }}
              >
                <div
                  style={{
                    fontFamily: TSOOL_FONTS.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    color: c.ochre,
                  }}
                >
                  {p.tag}
                </div>
                <div
                  style={{
                    fontFamily: TSOOL_FONTS.display,
                    fontSize: 22,
                    fontWeight: 600,
                    color: c.ink,
                    marginTop: 2,
                  }}
                >
                  {p.title}
                </div>
                <div
                  style={{
                    fontFamily: TSOOL_FONTS.sans,
                    fontSize: 15,
                    color: c.muted,
                    marginTop: 2,
                  }}
                >
                  {p.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
