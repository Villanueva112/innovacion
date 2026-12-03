import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TsoolBackground } from "../components/TsoolBackground";
import { PresenterFrame } from "../components/PresenterFrame";
import { TeamCard } from "../components/TeamCard";
import { TSOOL_COLORS, TSOOL_FONTS, TSOOL_SPRINGS } from "../design/tokens";

const TEAM = [
  {
    initials: "BC",
    name: "Braulio Samuel Cuevas García",
    role: "Frente A · UX/UI y Design Thinking",
    contribution: "Arquetipos, mockups y flujos de usuario",
  },
  {
    initials: "MD",
    name: "Mauricio Dzay Villanueva",
    role: "Frente B · Arquitectura y Prototipo",
    contribution: "Modelo SQL, serverless y HTML navegable",
  },
  {
    initials: "CM",
    name: "Capi Madera De Regil",
    role: "Frente C · Investigación y PI",
    contribution: "Datos sureste, ODS, MARCIA-IMPI y TRL 3–4",
  },
  {
    initials: "JM",
    name: "Jareth Jaziel Moo Pan",
    role: "Frente D · Impacto y Negocio",
    contribution: "Estudio n=24, KPIs, CANVAS y finanzas",
  },
  {
    initials: "MP",
    name: "Martín Jesús Pool Chuc",
    role: "Frente E · Integración y Pitch",
    contribution: "Propuesta maestra, Roadmap e IA transparente",
  },
];

const STATES = [
  { label: "Mes 1–3 · Yucatán (Piloto)", active: true },
  { label: "Mes 5 · Campeche y Q. Roo", active: true },
  { label: "Mes 6 · Tabasco y Chiapas (TRL 7)", active: true },
];

export const Scene05TeamVision: React.FC<{ startFromFrame?: number }> = ({
  startFromFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = TSOOL_COLORS.abisal;

  // Appear promptly at 1.5s (frame 45) inside the 10.9s scene
  const roadmapSpring = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: TSOOL_SPRINGS.smooth,
  });

  return (
    <AbsoluteFill>
      <TsoolBackground mode="abisal" />

      <div
        style={{
          position: "absolute",
          inset: "44px 64px 142px 64px",
          display: "flex",
          gap: 34,
          alignItems: "stretch",
        }}
      >
        {/* Left: Presenter + Vision */}
        <div
          style={{
            width: "36%",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            flexShrink: 0,
          }}
        >
          <div style={{ flex: 1 }}>
            <PresenterFrame
              mode="abisal"
              layout="split"
              startFromFrame={startFromFrame}
              label="Equipo Munin · Ingeniería de Software UADY"
            />
          </div>

          <div
            style={{
              backgroundColor: c.surface,
              border: `1.5px solid ${c.jade}`,
              borderRadius: 18,
              padding: "16px 20px",
              opacity: roadmapSpring,
              transform: `translateY(${interpolate(roadmapSpring, [0, 1], [16, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: TSOOL_FONTS.mono,
                fontSize: 12,
                fontWeight: 700,
                color: c.jade,
                marginBottom: 4,
              }}
            >
              VISIÓN A 5 AÑOS
            </div>
            <div
              style={{
                fontFamily: TSOOL_FONTS.display,
                fontSize: 21,
                lineHeight: 1.25,
                color: c.ink,
              }}
            >
              Ningún joven del sureste pierde una beca por desinformación.
            </div>
          </div>
        </div>

        {/* Right: 5 Team Cards + Prominent 5-State Roadmap */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 14,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: TSOOL_FONTS.mono,
                fontSize: 13,
                fontWeight: 700,
                color: c.ochre,
                letterSpacing: "0.06em",
              }}
            >
              EQUIPO MUNIN · FACULTAD DE MATEMÁTICAS, UADY
            </div>
            <h2
              style={{
                margin: "4px 0 0",
                fontFamily: TSOOL_FONTS.display,
                fontSize: 38,
                color: c.ink,
              }}
            >
              Talento regional construyendo inclusión digital
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
            }}
          >
            {TEAM.map((m, idx) => (
              <div
                key={m.name}
                style={{ gridColumn: idx === 4 ? "span 2" : "span 1" }}
              >
                <TeamCard
                  initials={m.initials}
                  name={m.name}
                  role={m.role}
                  contribution={m.contribution}
                  delayFrames={idx * 10}
                />
              </div>
            ))}
          </div>

          {/* 6-month 5-state expansion bar */}
          <div
            style={{
              backgroundColor: c.surface2,
              border: `1.5px solid ${c.jade}`,
              borderRadius: 16,
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              opacity: roadmapSpring,
            }}
          >
            <div
              style={{
                fontFamily: TSOOL_FONTS.mono,
                fontSize: 12,
                fontWeight: 700,
                color: c.jade,
                flexShrink: 0,
              }}
            >
              ESCALA 5 ESTADOS (6 MESES):
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
              {STATES.map((st) => (
                <span
                  key={st.label}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 999,
                    backgroundColor: c.jadeSoft,
                    border: `1px solid rgba(124, 230, 194, 0.35)`,
                    color: c.ink,
                    fontFamily: TSOOL_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  {st.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
