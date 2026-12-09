import { Box, Typography } from "@mui/material";
import type { Publication } from "../../data/profile";
import { fonts, palette } from "../../theme";
import { Authors } from "../Authors";
import { PillButton } from "../PillButton";
import { Tag } from "../Tag";
import { TextLink } from "../TextLink";

/** Pinboard-style paper card: the figure mounted on a soft tile, details underneath. */
export function PaperPin({ publication, tone = "accent" }: { publication: Publication; tone?: "accent" | "mist" }) {
  const { title, short, authors, authorNote, venue, year, status, image, imageAlt, topics, links } =
    publication;
  const primary = links[0]?.href;

  return (
    <Box component="article" sx={{ breakInside: "avoid", pb: { xs: 6, md: 7 } }}>
      <Box
        component="a"
        href={primary}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden
        sx={{
          display: "block",
          bgcolor: tone === "accent" ? palette.accent : palette.mist,
          borderRadius: "22px",
          p: { xs: 2, md: 3 },
          transition: "transform 350ms cubic-bezier(0.2, 0.7, 0.2, 1)",
          "&:hover": { transform: "translateY(-4px)" },
        }}
      >
        {image ? (
          <Box sx={{ bgcolor: palette.paper, borderRadius: "12px", p: { xs: 1.5, md: 2 } }}>
            <Box
              component="img"
              src={image}
              alt={imageAlt ?? ""}
              loading="lazy"
              decoding="async"
              sx={{ display: "block", width: "100%", height: "auto" }}
            />
          </Box>
        ) : (
          <Typography
            sx={{
              fontFamily: fonts.display,
              fontWeight: 700,
              fontSize: 48,
              letterSpacing: "-0.05em",
              lineHeight: 1,
              py: 6,
            }}
          >
            {short}
          </Typography>
        )}
      </Box>

      <Box sx={{ px: 0.5, pt: 2.5 }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 0.75, mb: 1.5 }}>
          <Box
            component="span"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              height: 24,
              px: 1.25,
              borderRadius: 999,
              bgcolor: palette.ink,
              color: palette.paper,
              fontSize: 12,
              fontWeight: 500,
              whiteSpace: "nowrap",
            }}
          >
            {venue} {year}
          </Box>
          {topics.map((topic) => (
            <Tag key={topic}>{topic}</Tag>
          ))}
        </Box>
        <Typography
          variant="h4"
          component="h3"
          sx={{ fontSize: { xs: 20, md: 23 }, lineHeight: 1.22, letterSpacing: "-0.025em" }}
        >
          {primary ? (
            <TextLink
              href={primary}
              sx={{ textDecorationColor: "transparent", "&:hover": { textDecorationColor: palette.accentDeep } }}
            >
              {title}
            </TextLink>
          ) : (
            title
          )}
        </Typography>
        <Authors authors={authors} note={authorNote} sx={{ mt: 1.25 }} />
        {status && (
          <Typography variant="body2" sx={{ mt: 0.5, color: "text.secondary", fontStyle: "italic" }}>
            {status}
          </Typography>
        )}
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 2.25 }}>
          {links.map((link) => (
            <PillButton key={link.href} href={link.href} size="sm">
              {link.label}
            </PillButton>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
