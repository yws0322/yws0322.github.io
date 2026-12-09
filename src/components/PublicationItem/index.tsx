import { Box, Typography } from "@mui/material";
import type { Publication } from "../../data/profile";
import { palette } from "../../theme";
import { Authors } from "../Authors";
import { ExternalGlyph, TextLink } from "../TextLink";

/** Compact paper row for the CV page. */
export function PublicationItem({ publication }: { publication: Publication }) {
  const { title, authors, authorNote, venue, year, status, links } = publication;
  return (
    <Box
      component="article"
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "168px minmax(0, 1fr)" },
        columnGap: 4,
        rowGap: 0.75,
        py: { xs: 3, md: 3.5 },
      }}
    >
      <Typography variant="overline" component="p" sx={{ color: palette.accentInk, fontWeight: 600 }}>
        {venue} {year}
      </Typography>
      <Box>
        <Typography variant="h4" component="h3">
          {title}
        </Typography>
        <Authors authors={authors} note={authorNote} sx={{ mt: 0.75 }} />
        {status && (
          <Typography variant="body2" sx={{ color: "text.secondary", fontStyle: "italic" }}>
            {status}
          </Typography>
        )}
        <Box sx={{ display: "flex", flexWrap: "wrap", columnGap: 2.5, rowGap: 0.5, mt: 1.25 }}>
          {links.map((link) => (
            <Typography key={link.href} variant="body2" component="span" sx={{ fontWeight: 500 }}>
              <TextLink href={link.href}>
                {link.label}
                <ExternalGlyph />
              </TextLink>
            </Typography>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
