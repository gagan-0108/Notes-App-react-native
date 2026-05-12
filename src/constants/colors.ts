/**
 * Notes App — Color Palette
 * Solid black theme with white shade text shadows.
 * Both dark and light palettes defined here.
 */

export type AppTheme = {
  bg: string;
  surface: string;
  surfaceBorder: string;
  heading: string;
  body: string;
  muted: string;
  accent: string;
  accentText: string;
  inputBg: string;
  inputBorder: string;
  shadow: string;
  overlay: string;
  textShadow: string;
  placeholder: string;
};

const DARK_PALETTE: AppTheme = {
  bg: "#000000",
  surface: "#0A0A0A",
  surfaceBorder: "#1A1A1A",
  heading: "#FFFFFF",
  body: "#E0E0E0",
  muted: "#777777",
  accent: "#FFFFFF",
  accentText: "#000000",
  inputBg: "#111111",
  inputBorder: "#2A2A2A",
  shadow: "rgba(255, 255, 255, 0.04)",
  overlay: "rgba(0, 0, 0, 0.85)",
  textShadow: "rgba(255, 255, 255, 0.15)",
  placeholder: "#555555",
};

const LIGHT_PALETTE: AppTheme = {
  bg: "#FAFAFA",
  surface: "#FFFFFF",
  surfaceBorder: "#E5E5E5",
  heading: "#111111",
  body: "#333333",
  muted: "#888888",
  accent: "#111111",
  accentText: "#FFFFFF",
  inputBg: "#F0F0F0",
  inputBorder: "#D4D4D4",
  shadow: "rgba(0, 0, 0, 0.06)",
  overlay: "rgba(255, 255, 255, 0.85)",
  textShadow: "rgba(0, 0, 0, 0.08)",
  placeholder: "#AAAAAA",
};

export { DARK_PALETTE, LIGHT_PALETTE };
