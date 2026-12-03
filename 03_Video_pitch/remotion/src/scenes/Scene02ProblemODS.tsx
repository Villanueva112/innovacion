import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TsoolBackground } from "../components/TsoolBackground";
import { PresenterFrame } from "../components/PresenterFrame";
import { TSOOL_COLORS, TSOOL_FONTS, TSOOL_SPRINGS } from "../design/tokens";

const PAIN_POINTS = [
  {
    tag: "DISPERSIÓN",
    title: "Portales, PDFs y redes sociales aisladas",
    detail: "Convocatorias con fechas cambiantes sin un punto central confiable.",
  },
  {
    tag: "REGLAS OCULTAS",
    title: "Incompatibilidad no advertida",
    detail: "Estudiantes pierden apoyos al duplicar programas sin saberlo.",
  },
  {
    tag: "BRECHA DIGITAL",
    title: "50.7% de hogares sin internet en Chiapas",
    detail: "Sitios pesados y saturados excluyen a estudiantes foráneos (ENDUTIH 2024).",
  },
];

const COMPETITORS = [
  { name: "SUBES (Federal)", gap: "No integra estatales/privadas ni checklist" },
  { name: "Portales Estatales", gap: "PDFs dispersos sin filtros ni compatibilidad" },
  { name: "Directorios Estáticos", gap: "Enlaces caducos y publicidad con rastreo" },
];

export const Scene02ProblemODS: React.FC<{ startFromFrame?: number }> = ({
  startFromFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = TSOOL_COLORS.abisal;

  // Switch at 24.65s into scene ("Las plataformas actuales no integran...")
  const switchFrame = Math.round(24.65 * fps);
  const showComparison = frame >= switchFrame;
  const compSpring = spring({
    frame: Math.max(0, frame - switchFrame),
    fps,
    config: TSOOL_SPRINGS.smooth,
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
        {/* Left: Presenter */}
        <div style={{ width: "38%", height: "100%", flexShrink: 0 }}>
          <PresenterFrame
            mode="abisal"
            layout="split"
            startFromFrame={startFromFrame}
            label="Evidencia Empírica · Design Thinking"
          />
        </div>

        {/* Right: Pain points, ODS, and Benchmarking */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <div>
              <div
                style={{
                  fontFamily: TSOOL_FONTS.mono,
                  fontSize: 13,
                  color: c.jade,
                  letterSpacing: "0.06em",
                  fontWeight: 600,
                }}
              >
                ETAPA EMPATIZAR · N = 24 ENTREVISTAS REALES
              </div>
              <h2
                style={{
                  margin: "4px 0 0",
                  fontFamily: TSOOL_FONTS.display,
                  fontSize: 40,
                  lineHeight: 1.1,
                  color: c.ink,
                }}
              >
                Por qué se pierden becas hoy
              </h2>
            </div>

            <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
              {["ODS 4 · Meta 4.3", "ODS 10 · Meta 10.2"].map((ods) => (
                <div
                  key={ods}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 12,
                    backgroundColor: c.jadeSoft,
                    border: `1px solid ${c.jade}`,
                    color: c.jade,
                    fontFamily: TSOOL_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  {ods}
                </div>
              ))}
            </div>
          </div>

          {!showComparison ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {PAIN_POINTS.map((item, idx) => {
                const s = spring({
                  frame: Math.max(0, frame - idx * 35),
                  fps,
                  config: TSOOL_SPRINGS.snappy,
                });
                return (
                  <div
                    key={item.tag}
                    style={{
                      backgroundColor: c.surface,
                      border: `1px solid ${c.line}`,
                      borderRadius: 16,
                      padding: "18px 22px",
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                      opacity: s,
                      transform: `translateX(${interpolate(s, [0, 1], [24, 0])}px)`,
                    }}
                  >
                    <div
                      style={{
                        padding: "6px 12px",
                        borderRadius: 10,
                        backgroundColor: c.ochreSoft,
                        color: c.ochre,
                        fontFamily: TSOOL_FONTS.mono,
                        fontSize: 12,
                        fontWeight: 700,
                        minWidth: 138,
                        textAlign: "center",
                      }}
                    >
                      {item.tag}
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: TSOOL_FONTS.display,
                          fontSize: 22,
                          fontWeight: 600,
                          color: c.ink,
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontFamily: TSOOL_FONTS.sans,
                          fontSize: 16,
                          color: c.muted,
                          marginTop: 3,
                        }}
                      >
                        {item.detail}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                opacity: compSpring,
                transform: `translateY(${interpolate(compSpring, [0, 1], [16, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: TSOOL_FONTS.mono,
                  fontSize: 13,
                  color: c.ochre,
                  fontWeight: 600,
                }}
              >
                BENCHMARKING TECNOLÓGICO (ORTIZ &amp; NAGLES, 2013)
              </div>
              {COMPETITORS.map((comp) => (
                <div
                  key={comp.name}
                  style={{
                    backgroundColor: c.surface,
                    border: `1px solid ${c.line}`,
                    borderRadius: 16,
                    padding: "16px 20px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      fontFamily: TSOOL_FONTS.display,
                      fontSize: 21,
                      fontWeight: 600,
                      color: c.ink,
                    }}
                  >
                    {comp.name}
                  </div>
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: c.dangerSoft,
                      color: c.danger,
                      fontFamily: TSOOL_FONTS.sans,
                      fontSize: 15,
                      fontWeight: 500,
                    }}
                  >
                    ✕ {comp.gap}
                  </div>
                </div>
              ))}
              <div
                style={{
                  backgroundColor: c.jadeSoft,
                  border: `1px solid ${c.jade}`,
                  borderRadius: 16,
                  padding: "16px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: TSOOL_FONTS.display,
                    fontSize: 22,
                    fontWeight: 700,
                    color: c.jade,
                  }}
                >
                  Tsool Becas (Equipo Munin)
                </span>
                <span
                  style={{
                    fontFamily: TSOOL_FONTS.sans,
                    fontSize: 16,
                    fontWeight: 600,
                    color: c.ink,
                  }}
                >
                  ✓ Reglas deterministas + Checklist + Alertas + &lt; 300 KB
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
