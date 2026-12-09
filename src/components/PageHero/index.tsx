import type { ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import { palette } from "../../theme";
import { Container } from "../Container";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
}

const rise = (delay = 0) => ({
  animation: `rise 700ms cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}ms both`,
});

/** Blush-pink opening band with an oversized title. */
export function PageHero({ eyebrow, title, lead, actions, footer }: PageHeroProps) {
  return (
    <Box sx={{ bgcolor: palette.accent, pt: { xs: 15, md: 21 }, pb: { xs: 6, md: 8 } }}>
      <Container>
        {eyebrow && (
          <Typography variant="overline" component="p" sx={{ mb: { xs: 2.5, md: 3.5 }, ...rise() }}>
            {eyebrow}
          </Typography>
        )}
        <Typography variant="h1" sx={rise(60)}>
          {title}
        </Typography>
        {(lead || actions) && (
          <Box
            sx={{
              mt: { xs: 5, md: 8 },
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { xs: "flex-start", md: "flex-end" },
              justifyContent: "space-between",
              gap: 4,
              ...rise(140),
            }}
          >
            {lead && (
              <Typography variant="subtitle1" component="p" sx={{ maxWidth: 720, textWrap: "balance" }}>
                {lead}
              </Typography>
            )}
            {actions && <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.25 }}>{actions}</Box>}
          </Box>
        )}
        {footer && <Box sx={{ mt: { xs: 5, md: 7 }, ...rise(200) }}>{footer}</Box>}
      </Container>
    </Box>
  );
}
