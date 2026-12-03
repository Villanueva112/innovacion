import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TsoolBackground } from "../components/TsoolBackground";
import { PresenterFrame } from "../components/PresenterFrame";
import { StatCard } from "../components/StatCard";
import { TSOOL_COLORS, TSOOL_FONTS, TSOOL_SPRINGS } from "../design/tokens";

const BUSINESS_LAYERS = [
  {
    layer: "CAPA 1 · DÍA 1",
    title: "Anuncios Contextuales Educativos",
    desc: "Sin cookies ni perfilado · Cubre costo serverless (~$300 MXN/mes).",
    accent: "jade" as const,
  },
  {
    layer: "CAPA 2 · MES 4+",
    title: "Patrocinios Privados y RSE",
    desc: "Universidades privadas y empresas ($8k–$14k/mes) · Punto de equilibrio.",
    accent: "ochre" as const,
  },
  {
    layer: "CAPA 3 · COMUNIDAD",
    title: "Donaciones + Aliados Públicos",
    desc: "Aportaciones voluntarias (estilo Wikipedia) · UADY como aliado no monetario.",
    accent: "jade" as const,
  },
];

export const Scene04ImpactBusiness: React.FC<{ startFromFrame?: number }> = ({
  startFromFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = TSOOL_COLORS.caliza;

  // Switch cleanly at 20.3s into scene ("Además, es 100% gratuito...")
  const switchFrame = Math.round(20.3 * fps);
  const showBusiness = frame >= switchFrame;
  const bizSpring = spring({
    frame: Math.max(0, frame - switchFrame),
    fps,
    config: TSOOL_SPRINGS.smooth,
  });

  return (
    <AbsoluteFill>
      <TsoolBackground mode="caliza" />

      <div
        style={{
          position: "absolute",
          inset: "48px 64px 136px 64px",
          display: "flex",
          gap: 36,
          alignItems: "stretch",
        }}
      >
        {/* Left: Impact or Business */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 18,
          }}
        >
          {!showBusiness ? (
            <>
              <div>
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
                  }}
                >
                  TRIPLE IMPACTO MEDIBLE · PILOTO YUCATÁN AÑO 1
                </div>
                <h2
                  style={{
                    margin: "10px 0 0",
                    fontFamily: TSOOL_FONTS.display,
                    fontSize: 44,
                    lineHeight: 1.08,
                    color: c.ink,
                  }}
                >
                  Indicadores verificables de desarrollo sostenible
                </h2>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                }}
              >
                <StatCard
                  mode="caliza"
                  label="IMPACTO SOCIAL"
                  value="≥ 2,500"
                  detail="Estudiantes activos · ≥ 80% claridad percibida"
                  accent="jade"
                  delayFrames={15}
                />
                <StatCard
                  mode="caliza"
                  label="IMPACTO ECONÓMICO"
                  value="-50% tiempo"
                  detail="En búsqueda · ≥ 1,000 checklists completos"
                  accent="ochre"
                  delayFrames={80}
                />
                <StatCard
                  mode="caliza"
                  label="AMBIENTAL · PAPEL"
                  value="≥ 10,000"
                  detail="Hojas evitadas por impresiones duplicadas o vencidas"
                  accent="jade"
                  delayFrames={240}
                />
                <StatCard
                  mode="caliza"
                  label="AMBIENTAL · MOVILIDAD"
                  value="≥ 2,000"
                  detail="Traslados físicos informativos innecesarios evitados"
                  accent="jade"
                  delayFrames={280}
                />
              </div>
            </>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                opacity: bizSpring,
                transform: `translateY(${interpolate(bizSpring, [0, 1], [18, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <div>
                  <div
                    style={{
                      fontFamily: TSOOL_FONTS.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      color: c.jade,
                    }}
                  >
                    MODELO FREEMIUM SOCIAL · 100% GRATUITO PARA ALUMNOS
                  </div>
                  <h2
                    style={{
                      margin: "6px 0 0",
                      fontFamily: TSOOL_FONTS.display,
                      fontSize: 38,
                      lineHeight: 1.1,
                      color: c.ink,
                    }}
                  >
                    Sostenibilidad en 3 capas bajo LFPDPPP
                  </h2>
                </div>
                <div
                  style={{
                    padding: "8px 14px",
                    borderRadius: 12,
                    backgroundColor: c.ochreSoft,
                    border: `1px solid rgba(154, 99, 16, 0.35)`,
                    color: c.ochre,
                    fontFamily: TSOOL_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  LFPDPPP · CERO VENTA DE DATOS
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                {BUSINESS_LAYERS.map((b) => (
                  <div
                    key={b.layer}
                    style={{
                      backgroundColor: c.surface,
                      border: `1px solid ${c.line}`,
                      borderRadius: 16,
                      padding: "14px 20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 18,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: TSOOL_FONTS.mono,
                          fontSize: 12,
                          fontWeight: 700,
                          color: b.accent === "ochre" ? c.ochre : c.jade,
                        }}
                      >
                        {b.layer}
                      </div>
                      <div
                        style={{
                          fontFamily: TSOOL_FONTS.display,
                          fontSize: 22,
                          fontWeight: 600,
                          color: c.ink,
                        }}
                      >
                        {b.title}
                      </div>
                      <div
                        style={{
                          fontFamily: TSOOL_FONTS.sans,
                          fontSize: 15,
                          color: c.muted,
                          marginTop: 2,
                        }}
                      >
                        {b.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  backgroundColor: c.surface,
                  border: `1px solid ${c.line}`,
                  borderRadius: 16,
                  padding: "10px 16px",
                  height: 170,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <Img
                  src={staticFile("assets/grafica_modelo_financiero.png")}
                  style={{ height: "100%", width: "auto", objectFit: "contain", borderRadius: 10 }}
                />
                <div style={{ fontFamily: TSOOL_FONTS.sans, fontSize: 15, color: c.muted, lineHeight: 1.4 }}>
                  <strong style={{ color: c.ink, fontFamily: TSOOL_FONTS.display, fontSize: 18 }}>
                    Punto de equilibrio en Mes 4:
                  </strong>
                  <br />
                  Costo fijo inicial mínimo (~$300 MXN/mes) cubierto desde el Mes 1.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Presenter Split */}
        <div style={{ width: "36%", height: "100%", flexShrink: 0 }}>
          <PresenterFrame
            mode="caliza"
            layout="split"
            startFromFrame={startFromFrame}
            label="Impacto y Viabilidad · Tsool Becas"
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
