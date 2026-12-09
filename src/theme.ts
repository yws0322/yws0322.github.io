import { createTheme } from "@mui/material/styles";

/**
 * Design tokens. The whole look comes from these few values:
 * white paper, near-black ink, a soft mint accent and a cool neutral.
 */
export const palette = {
  ink: "#111111",
  paper: "#FFFFFF",
  accent: "#D3F0E2",
  accentDeep: "#86D1AE",
  accentInk: "#1F7A55",
  mist: "#EEF3F0",
  muted: "#666666",
  line: "#E2E8E4",
  night: "#111111",
  nightLine: "rgba(255, 255, 255, 0.16)",
  nightMuted: "rgba(255, 255, 255, 0.64)",
} as const;

export const fonts = {
  display: '"Inter Tight", "Inter", "Helvetica Neue", Arial, sans-serif',
  body: '"Inter", "Helvetica Neue", Arial, sans-serif',
} as const;

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: palette.ink, contrastText: palette.paper },
    secondary: { main: palette.accentInk },
    background: { default: palette.paper, paper: palette.paper },
    text: { primary: palette.ink, secondary: palette.muted },
    divider: palette.line,
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: fonts.body,
    h1: {
      fontFamily: fonts.display,
      fontWeight: 700,
      fontSize: "clamp(3.5rem, 11vw, 9.5rem)",
      lineHeight: 0.9,
      letterSpacing: "-0.055em",
    },
    h2: {
      fontFamily: fonts.display,
      fontWeight: 700,
      fontSize: "clamp(2.75rem, 6vw, 4.75rem)",
      lineHeight: 0.95,
      letterSpacing: "-0.05em",
    },
    h3: {
      fontFamily: fonts.display,
      fontWeight: 600,
      fontSize: "clamp(1.375rem, 2.2vw, 1.75rem)",
      lineHeight: 1.15,
      letterSpacing: "-0.03em",
    },
    h4: {
      fontFamily: fonts.display,
      fontWeight: 600,
      fontSize: "1.1875rem",
      lineHeight: 1.3,
      letterSpacing: "-0.02em",
    },
    subtitle1: {
      fontSize: "clamp(1.125rem, 1.6vw, 1.375rem)",
      lineHeight: 1.45,
      letterSpacing: "-0.015em",
    },
    body1: { fontSize: "1rem", lineHeight: 1.7 },
    body2: { fontSize: "0.9375rem", lineHeight: 1.6 },
    overline: {
      fontSize: "0.8125rem",
      fontWeight: 500,
      lineHeight: 1.6,
      letterSpacing: "-0.005em",
      textTransform: "none",
    },
    button: { textTransform: "none", fontWeight: 500, letterSpacing: "-0.005em" },
  },
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiCssBaseline: {
      styleOverrides: { ":root": { "--accent": palette.accent, "--accent-ink": palette.accentInk } },
    },
  },
});
