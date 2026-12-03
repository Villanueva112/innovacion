import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TsoolBackground } from "../components/TsoolBackground";
import { TsoolIsotype } from "../components/TsoolIsotype";
import { DeviceStage, DemoFlowSpec } from "../components/DeviceStage";
import { PresenterFrame } from "../components/PresenterFrame";
import { TSOOL_COLORS, TSOOL_FONTS, TSOOL_SPRINGS } from "../design/tokens";
import timeline from "../data/timeline.json";

const TECH_PILLS = [
  { tag: "ARQUITECTURA", title: "Monolito Modular Serverless", sub: "Frontend < 300 KB · Carga rápida en redes 3G", highlight: false },
  { tag: "CONFIABILIDAD", title: "0% IA / Scraping Riesgoso", sub: "Reglas deterministas + curaduría humana verificada", highlight: false },
  { tag: "MADUREZ TECNOLÓGICA", title: "TRL 3–4 (Prototipo Validado)", sub: "Mockup navegable < 115 KB probado en 6 flujos clave", highlight: true },
  { tag: "PROPIEDAD INTELECTUAL", title: "INDAUTOR + Marca Mixta IMPI", sub: "Búsqueda MARCIA Clases 41 y 42 (0 colisiones idénticas)", highlight: false },
];

export const Scene03SolutionFlows: React.FC<{ startFromFrame?: number }> = ({
  startFromFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = TSOOL_COLORS.caliza;

  // Exact local scene landmarks synced to speaker audio:
  // 0 .. 9.2s (0..276f): Brand Reveal ("Por eso creamos Tsool Becas...")
  // 9.2 .. 44.4s (276..1332f): Live 6 Flows Demo
  // 44.4 .. 54.3s (1332..1629f+): Architecture + TRL 3-4 + INDAUTOR/IMPI
  const demoStartFrame = Math.round(9.2 * fps); // 276
  const techStartFrame = Math.round(44.4 * fps); // 1332

  const isReveal = frame < demoStartFrame;
  const isTechSummary = frame >= techStartFrame;

  const flows = timeline.demoFlows as DemoFlowSpec[];
  const flowWindows: { flow: DemoFlowSpec; from: number; dur: number; idx: number }[] = [];
  let flowCursor = demoStartFrame;
  flows.forEach((f, idx) => {
    const dur =
      idx === flows.length - 1
        ? techStartFrame - flowCursor
        : Math.round(f.durationSec * fps);
    flowWindows.push({ flow: f, from: flowCursor, dur, idx });
    flowCursor += dur;
  });

  const activeWindow =
    flowWindows.find((w) => frame >= w.from && frame < w.from + w.dur) ||
    flowWindows[0];

  const revealSpring = spring({
    frame,
    fps,
    config: TSOOL_SPRINGS.smooth,
  });

  const techSpring = spring({
    frame: Math.max(0, frame - techStartFrame),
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
          top: 28,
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
            const activeIdx = activeWindow.idx;
            const highlighted =
              !isReveal &&
              !isTechSummary &&
              ((activeIdx === 0 && (idx === 0 || idx === 1)) ||
                (activeIdx === 1 && idx === 2) ||
                (activeIdx === 2 && idx === 3) ||
                (activeIdx === 3 && idx === 4) ||
                (activeIdx === 4 && idx === 5));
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

      {/* PHASE A: Brand Reveal (0..9.2s) */}
      <Sequence from={0} durationInFrames={demoStartFrame}>
        <div
          style={{
            position: "absolute",
            inset: "102px 64px 136px 64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 42,
          }}
        >
          <div
            style={{
              flex: 1,
              opacity: revealSpring,
              transform: `translateY(${interpolate(revealSpring, [0, 1], [20, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
              <span
                style={{
                  display: "inline-flex",
                  padding: "7px 14px",
                  borderRadius: 999,
                  backgroundColor: c.jadeSoft,
                  border: `1px solid ${c.jade}`,
                  color: c.jade,
                  fontFamily: TSOOL_FONTS.mono,
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                INGENIERÍA LIGERA · &lt; 300 KB
              </span>
              <span
                style={{
                  display: "inline-flex",
                  padding: "7px 14px",
                  borderRadius: 999,
                  backgroundColor: c.ochreSoft,
                  color: c.ochre,
                  fontFamily: TSOOL_FONTS.mono,
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                MOBILE-FIRST · LFPDPPP
              </span>
            </div>

            <h1
              style={{
                margin: 0,
                fontFamily: TSOOL_FONTS.display,
                fontSize: 58,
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
                maxWidth: 720,
              }}
            >
              Centralización curada por humanos, validación determinista de reglas y
              cero registro obligatorio para empezar.
            </p>
          </div>

          <div
            style={{
              width: 430,
              display: "flex",
              flexDirection: "column",
              gap: 16,
              alignItems: "stretch",
            }}
          >
            <div
              style={{
                height: 220,
                borderRadius: 24,
                backgroundColor: c.surface,
                border: `1px solid ${c.line}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 18px 46px rgba(14, 50, 56, 0.08)",
                padding: 20,
              }}
            >
              <Img
                src={staticFile("assets/logo_tsool.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
            <div style={{ height: 240 }}>
              <PresenterFrame
                mode="caliza"
                layout="pip"
                startFromFrame={startFromFrame}
              />
            </div>
          </div>
        </div>
      </Sequence>

      {/* PHASE B: Live 6 Flows Demo (9.2..44.4s) — each flow in its own Sequence */}
      {!isReveal && !isTechSummary && (
        <div
          style={{
            position: "absolute",
            inset: "100px 64px 128px 64px",
            display: "flex",
            gap: 28,
            alignItems: "stretch",
          }}
        >
          {/* Left column: active flow card + constant-startFrom PiP */}
          <div
            style={{
              width: 390,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 16,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                backgroundColor: c.surface,
                border: `1px solid ${c.line}`,
                borderRadius: 20,
                padding: "22px 24px",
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
                DEMO REAL EN VIVO · FLUJO {activeWindow.flow.stepNumber}
              </div>
              <div
                style={{
                  fontFamily: TSOOL_FONTS.display,
                  fontSize: 29,
                  fontWeight: 600,
                  lineHeight: 1.15,
                  color: c.ink,
                }}
              >
                {activeWindow.flow.title}
              </div>
              <div
                style={{
                  fontFamily: TSOOL_FONTS.sans,
                  fontSize: 17,
                  lineHeight: 1.42,
                  color: c.muted,
                  marginTop: 10,
                }}
              >
                {activeWindow.flow.subtitle}
              </div>
              {activeWindow.flow.badge && (
                <div
                  style={{
                    marginTop: 14,
                    display: "inline-flex",
                    padding: "6px 12px",
                    borderRadius: 999,
                    backgroundColor: c.ochreSoft,
                    border: `1px solid rgba(154, 99, 16, 0.3)`,
                    color: c.ochre,
                    fontFamily: TSOOL_FONTS.mono,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {activeWindow.flow.badge}
                </div>
              )}
            </div>

            {/* Constant-startFrom Sequence for PiP so OffthreadVideo never stutters */}
            <div style={{ height: 292, position: "relative" }}>
              <Sequence
                from={demoStartFrame}
                durationInFrames={techStartFrame - demoStartFrame}
                layout="none"
              >
                <PresenterFrame
                  mode="caliza"
                  layout="pip"
                  startFromFrame={startFromFrame + demoStartFrame}
                />
              </Sequence>
            </div>
          </div>

          {/* Right column: Dual Desktop + Mobile Stage mounted per flow Sequence */}
          <div style={{ flex: 1, position: "relative" }}>
            {flowWindows.map((w) => (
              <Sequence
                key={w.flow.id}
                from={w.from}
                durationInFrames={w.dur}
                layout="none"
              >
                <DeviceStage activeFlow={w.flow} />
              </Sequence>
            ))}
          </div>
        </div>
      )}

      {/* PHASE C: Serverless + 0% IA + TRL 3-4 + INDAUTOR/IMPI (44.4s+) */}
      <Sequence from={techStartFrame} layout="none">
        <div
          style={{
            position: "absolute",
            inset: "102px 64px 136px 64px",
            display: "flex",
            gap: 28,
            alignItems: "stretch",
            opacity: techSpring,
            transform: `translateY(${interpolate(techSpring, [0, 1], [18, 0])}px)`,
          }}
        >
          {/* Left: Architecture diagram */}
          <div
            style={{
              width: "48%",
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
              ANEXO B · ARQUITECTURA SERVERLESS MODULAR (&lt; 300 KB)
            </div>
            <div style={{ flex: 1, overflow: "hidden", borderRadius: 14 }}>
              <Img
                src={staticFile("assets/anexo_b_arquitectura.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          </div>

          {/* Middle: 4 Engineering & PI cards */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
            {TECH_PILLS.map((p) => (
              <div
                key={p.tag}
                style={{
                  backgroundColor: p.highlight ? c.jadeSoft : c.surface,
                  border: `1.5px solid ${p.highlight ? c.jade : c.line}`,
                  borderRadius: 16,
                  padding: "14px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: TSOOL_FONTS.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    color: p.highlight ? c.jade : c.ochre,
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

          {/* Right small PiP */}
          <div style={{ width: 290, display: "flex", alignItems: "flex-end" }}>
            <div style={{ width: "100%", height: 240 }}>
              <PresenterFrame
                mode="caliza"
                layout="pip"
                startFromFrame={startFromFrame + techStartFrame}
              />
            </div>
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
