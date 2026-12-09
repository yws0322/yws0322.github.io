import { useId, type ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import { palette } from "../../theme";
import { Container } from "../Container";

interface SectionProps {
  id?: string;
  title: string;
  eyebrow?: string;
  intro?: ReactNode;
  action?: ReactNode;
  /** split: sticky title on the left, content on the right. stacked: title above full-width content. */
  layout?: "split" | "stacked";
  tone?: "light" | "dark";
  /** Split layout only: size the title column to the title instead of a third of the grid. */
  fitTitle?: boolean;
  divider?: boolean;
  children: ReactNode;
}

export function Section({
  id,
  title,
  eyebrow,
  intro,
  action,
  layout = "split",
  tone = "light",
  fitTitle = false,
  divider = false,
  children,
}: SectionProps) {
  const dark = tone === "dark";
  const headingId = useId();

  const header = (
    <Box>
      {eyebrow && (
        <Typography
          variant="overline"
          component="p"
          sx={{ color: dark ? palette.nightMuted : "text.secondary", mb: 1.5 }}
        >
          {eyebrow}
        </Typography>
      )}
      <Typography
        variant="h2"
        component="h2"
        id={headingId}
        sx={{ color: dark ? palette.accent : "text.primary" }}
      >
        {title}
      </Typography>
      {intro && (
        <Typography
          variant="body2"
          component="div"
          sx={{ mt: 2.5, maxWidth: 420, color: dark ? palette.nightMuted : "text.secondary" }}
        >
          {intro}
        </Typography>
      )}
    </Box>
  );

  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={headingId}
      sx={{
        py: { xs: 9, md: 13 },
        bgcolor: dark ? palette.night : "transparent",
        color: dark ? palette.paper : "text.primary",
        borderTop: divider ? `1px solid ${dark ? palette.nightLine : palette.line}` : "none",
      }}
    >
      <Container>
        {layout === "stacked" ? (
          <>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 3,
                mb: { xs: 4, md: 6 },
              }}
            >
              {header}
              {action}
            </Box>
            {children}
          </>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                md: fitTitle ? "auto minmax(0, 1fr)" : "minmax(0, 4fr) minmax(0, 8fr)",
              },
              columnGap: fitTitle ? { md: 12, lg: 15 } : 8,
              rowGap: 5,
            }}
          >
            <Box sx={{ alignSelf: "start", position: { md: "sticky" }, top: { md: 112 } }}>
              {header}
              {action && <Box sx={{ mt: 4 }}>{action}</Box>}
            </Box>
            <Box sx={{ minWidth: 0 }}>{children}</Box>
          </Box>
        )}
      </Container>
    </Box>
  );
}
