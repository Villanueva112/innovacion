export const TSOOL_COLORS = {
  abisal: {
    bg: "#07171B",
    surface: "#0D2329",
    surface2: "#133038",
    ink: "#F2EFE6",
    muted: "#9CB4B3",
    line: "rgba(242, 239, 230, 0.14)",
    lineStrong: "rgba(242, 239, 230, 0.28)",
    jade: "#7CE6C2",
    jadeInk: "#04191E",
    jadeSoft: "rgba(124, 230, 194, 0.15)",
    ochre: "#E5A93C",
    ochreSoft: "rgba(229, 169, 60, 0.16)",
    danger: "#FCA5A5",
    dangerSoft: "rgba(250, 128, 91, 0.18)",
    info: "#7DD3FC",
    infoSoft: "rgba(125, 211, 252, 0.14)",
    glass: "rgba(13, 35, 41, 0.86)",
  },
  caliza: {
    bg: "#F5F1E6",
    surface: "#FFFFFF",
    surface2: "#ECE6D8",
    ink: "#0E3238",
    muted: "#446066",
    line: "rgba(14, 50, 56, 0.13)",
    lineStrong: "rgba(14, 50, 56, 0.25)",
    jade: "#1F634D",
    jadeInk: "#FFFFFF",
    jadeSoft: "#E2F1EB",
    ochre: "#9A6310",
    ochreDot: "#D4932A",
    ochreSoft: "#FBF1DC",
    danger: "#991B1B",
    dangerSoft: "#FEE2E2",
    info: "#0E4D6E",
    infoSoft: "#E2F1F8",
    glass: "rgba(255, 255, 255, 0.88)",
  },
} as const;

export type TsoolThemeMode = "abisal" | "caliza";

export const TSOOL_FONTS = {
  display: '"Clash Display", "Geist", system-ui, -apple-system, sans-serif',
  sans: '"Geist", system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
  mono: '"Geist Mono", ui-monospace, SFMono-Regular, Consolas, monospace',
};

export const TSOOL_SPRINGS = {
  snappy: { damping: 20, stiffness: 160, mass: 0.9 },
  smooth: { damping: 26, stiffness: 110, mass: 1 },
  gentle: { damping: 32, stiffness: 80, mass: 1.1 },
};
