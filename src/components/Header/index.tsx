import { useEffect, useState } from "react";
import { Box, ButtonBase, Drawer, Typography, useScrollTrigger } from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router";
import { profile } from "../../data/profile";
import { fonts, palette } from "../../theme";
import { Container } from "../Container";
import { pillSx } from "../PillButton";
import { SocialLinks } from "../SocialLinks";
import { isExternal, newTab } from "../TextLink";
import { mergeSx } from "../sx";

const NAV = [
  { label: "about", to: "/#about" },
  { label: "papers", to: "/#papers" },
  { label: "cv", to: "/cv" },
];

function useIsActive() {
  const { pathname, hash } = useLocation();
  return (to: string) => {
    if (isExternal(to)) return false;
    const [path, section] = to.split("#");
    if (pathname !== path) return false;
    if (!section) return true;
    return hash === `#${section}` || (section === "about" && hash === "");
  };
}

function NavLink({ to, label, big = false }: { to: string; label: string; big?: boolean }) {
  const isActive = useIsActive();
  const external = isExternal(to);
  const active = isActive(to);
  const sx = {
    color: palette.ink,
    textDecoration: active ? "underline" : "none",
    textUnderlineOffset: big ? "0.12em" : "6px",
    textDecorationThickness: big ? "0.06em" : "1px",
    fontFamily: big ? fonts.display : fonts.body,
    fontSize: big ? "clamp(2.5rem, 12vw, 3.5rem)" : 14,
    fontWeight: big ? 700 : 500,
    letterSpacing: big ? "-0.045em" : "-0.005em",
    lineHeight: big ? 1.05 : 1.5,
    "&:hover": { textDecoration: "underline" },
  } as const;
  const content = (
    <>
      {label}
      {external && <span aria-hidden> ↗</span>}
    </>
  );
  return external ? (
    <Box component="a" href={to} sx={sx} {...newTab(to)}>
      {content}
    </Box>
  ) : (
    <Box component={RouterLink} to={to} sx={sx} aria-current={active ? "page" : undefined}>
      {content}
    </Box>
  );
}

function Brand() {
  return (
    <Box
      component={RouterLink}
      to="/"
      sx={{
        color: palette.ink,
        textDecoration: "none",
        fontFamily: fonts.display,
        fontWeight: 700,
        fontSize: 17,
        letterSpacing: "-0.03em",
      }}
    >
      {profile.name}
    </Box>
  );
}

export function Header() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 8 });

  useEffect(() => setMenuOpen(false), [pathname, hash]);

  return (
    <Box
      component="header"
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        bgcolor: scrolled ? "rgba(255, 255, 255, 0.86)" : "transparent",
        backdropFilter: scrolled ? "saturate(180%) blur(14px)" : "none",
        borderBottom: `1px solid ${scrolled ? palette.line : "transparent"}`,
        transition: "background-color 200ms ease, border-color 200ms ease",
      }}
    >
      <Container sx={{ height: { xs: 60, md: 68 }, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Brand />

        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 5 }}>
          <Box component="nav" aria-label="Main" sx={{ display: "flex", gap: 3.5 }}>
            {NAV.map((item) => (
              <NavLink key={item.label} {...item} />
            ))}
          </Box>
          <SocialLinks />
        </Box>

        <ButtonBase
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          sx={mergeSx(pillSx({ size: "sm", glyph: "none" }), { display: { md: "none" } })}
        >
          menu
        </ButtonBase>
      </Container>

      <Drawer
        anchor="top"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        slotProps={{ paper: { sx: { bgcolor: palette.accent, height: "100dvh", boxShadow: "none" } } }}
      >
        <Container sx={{ height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Brand />
          <ButtonBase onClick={() => setMenuOpen(false)} sx={pillSx({ size: "sm", glyph: "none" })}>
            close
          </ButtonBase>
        </Container>
        <Container sx={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", py: 5 }}>
          <Box component="nav" aria-label="Main" sx={{ display: "grid", gap: 1.5 }}>
            {NAV.map((item) => (
              <NavLink key={item.label} {...item} big />
            ))}
          </Box>
          <Box sx={{ display: "grid", gap: 2 }}>
            <Typography variant="body2">{profile.email}</Typography>
            <SocialLinks />
          </Box>
        </Container>
      </Drawer>
    </Box>
  );
}
