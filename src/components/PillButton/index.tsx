import type { ReactNode } from "react";
import { Box, ButtonBase } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { Link as RouterLink } from "react-router";
import { fonts, palette } from "../../theme";
import { isExternal, newTab } from "../TextLink";

type Variant = "outline" | "solid";
type Tone = "light" | "dark";
type Size = "md" | "sm";
type Glyph = "arrow" | "external" | "none";

interface PillStyle {
  variant?: Variant;
  tone?: Tone;
  size?: Size;
  glyph?: Glyph;
}

export function pillSx({ variant = "outline", tone = "light", size = "md", glyph = "arrow" }: PillStyle): SxProps<Theme> {
  const dark = tone === "dark";
  const fg = dark ? palette.paper : palette.ink;
  const solid = variant === "solid";
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 1,
    height: size === "sm" ? 32 : 46,
    px: size === "sm" ? 1.75 : 2.75,
    borderRadius: 999,
    border: "1px solid",
    borderColor: solid ? fg : dark ? "rgba(255,255,255,0.4)" : palette.ink,
    bgcolor: solid ? fg : "transparent",
    color: solid ? (dark ? palette.ink : palette.paper) : fg,
    fontFamily: fonts.body,
    fontSize: size === "sm" ? 13 : 15,
    fontWeight: 500,
    letterSpacing: "-0.005em",
    whiteSpace: "nowrap",
    textDecoration: "none",
    transition: "background-color 160ms ease, color 160ms ease, border-color 160ms ease",
    "& .pill-glyph": { transition: "transform 160ms ease" },
    "&:hover": solid
      ? { bgcolor: palette.accentInk, borderColor: palette.accentInk, color: palette.paper }
      : dark
        ? { bgcolor: palette.accent, borderColor: palette.accent, color: palette.ink }
        : { bgcolor: palette.ink, borderColor: palette.ink, color: palette.paper },
    "&:hover .pill-glyph": {
      transform: glyph === "external" ? "translate(2px, -2px)" : "translateX(3px)",
    },
    "&.Mui-focusVisible": { outline: `2px solid ${palette.accentInk}`, outlineOffset: 3 },
  };
}

export function PillGlyph({ glyph }: { glyph: Glyph }) {
  if (glyph === "none") return null;
  return (
    <Box component="span" aria-hidden className="pill-glyph" sx={{ display: "inline-block" }}>
      {glyph === "external" ? "↗" : "→"}
    </Box>
  );
}

interface PillButtonProps extends PillStyle {
  href: string;
  children: ReactNode;
}

/** Rounded link button. Internal paths use the router; others open normally. */
export function PillButton({ href, children, glyph, ...style }: PillButtonProps) {
  const external = isExternal(href);
  const resolved: Glyph = glyph ?? (href.startsWith("http") ? "external" : "arrow");
  const sx = pillSx({ ...style, glyph: resolved });

  if (external) {
    return (
      <ButtonBase component="a" href={href} sx={sx} {...newTab(href)}>
        {children}
        <PillGlyph glyph={resolved} />
      </ButtonBase>
    );
  }
  return (
    <ButtonBase component={RouterLink} to={href} sx={sx}>
      {children}
      <PillGlyph glyph={resolved} />
    </ButtonBase>
  );
}
