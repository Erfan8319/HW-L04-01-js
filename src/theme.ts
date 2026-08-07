// Centralized design tokens. Static colors are also mirrored in
// tailwind.config.ts as class names (bg-primary, text-income, ...).
// This JS copy stays because Recharts and a few dynamic inline styles
// need real color *values*, not class names.
export const COLORS = {
  glassBorder: "rgba(255,255,255,0.09)",
  textMuted: "#8B93B8",
  primary: "#7C5CFC",
  income: "#05CD99",
  expense: "#FF6B6B",
  surfaceTooltip: "#1a1f45",
};

export const PALETTE = [
  "#FF9066",
  "#4FD1C5",
  "#F6C945",
  "#B794F4",
  "#63B3ED",
  "#FC8181",
  "#05CD99",
  "#F687B3",
  "#7C5CFC",
  "#A0AEC0",
];
