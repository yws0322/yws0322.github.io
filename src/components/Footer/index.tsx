import { Box, Typography } from "@mui/material";
import { profile } from "../../data/profile";
import { fonts, palette } from "../../theme";
import { Container } from "../Container";
import { RuleList } from "../RuleList";

const CONTACTS = [
  { label: "Email", detail: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", detail: "@yws0322", href: profile.links.github },
  { label: "LinkedIn", detail: profile.name, href: profile.links.linkedin },
];

/** Black contact band that closes every page. */
export function Footer() {
  return (
    <Box
      component="footer"
      sx={{ bgcolor: palette.night, color: palette.paper, borderTop: `1px solid ${palette.nightLine}` }}
    >
      <Container sx={{ pt: { xs: 9, md: 13 }, pb: 4 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 4fr) minmax(0, 8fr)" },
            columnGap: 8,
            rowGap: 5,
          }}
        >
          <Typography variant="h2" component="h2" sx={{ color: palette.accent }}>
            Contact
          </Typography>
          <Box>
            <RuleList tone="dark" component="ul">
              {CONTACTS.map((item) => (
                <li key={item.label}>
                  <Box
                    component="a"
                    href={item.href}
                    {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      gap: 2,
                      py: 2.25,
                      color: "inherit",
                      textDecoration: "none",
                      "& .row-glyph": { display: "inline-block", transition: "transform 160ms ease" },
                      "&:hover": { color: palette.accent },
                      "&:hover .row-glyph": { transform: "translate(2px, -2px)" },
                    }}
                  >
                    <Typography
                      component="span"
                      sx={{ fontFamily: fonts.display, fontWeight: 600, fontSize: 20, letterSpacing: "-0.02em" }}
                    >
                      {item.label}
                    </Typography>
                    <Typography component="span" variant="body2" sx={{ color: palette.nightMuted }}>
                      {item.detail} <span className="row-glyph" aria-hidden>↗</span>
                    </Typography>
                  </Box>
                </li>
              ))}
            </RuleList>
          </Box>
        </Box>
        <Box
          sx={{
            mt: { xs: 9, md: 12 },
            pt: 3,
            borderTop: `1px solid ${palette.nightLine}`,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 2,
            color: palette.nightMuted,
            fontSize: 13,
          }}
        >
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <Box
            component="button"
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            sx={{
              all: "unset",
              cursor: "pointer",
              "&:hover": { color: palette.paper },
              "&:focus-visible": { outline: `2px solid ${palette.accent}`, outlineOffset: 3 },
            }}
          >
            Back to top ↑
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
