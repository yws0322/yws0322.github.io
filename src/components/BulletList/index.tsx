import type { ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import { palette } from "../../theme";

interface BulletListProps {
  items: ReactNode[];
  tone?: "light" | "dark";
}

/** Detail bullets with small pink dots. */
export function BulletList({ items, tone = "light" }: BulletListProps) {
  const dark = tone === "dark";
  return (
    <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, mt: 1.5, display: "grid", gap: 0.75 }}>
      {items.map((item, index) => (
        <Typography
          key={index}
          component="li"
          variant="body2"
          sx={{
            position: "relative",
            pl: 2.25,
            color: dark ? palette.nightMuted : "text.primary",
            "&::before": {
              content: '""',
              position: "absolute",
              left: 2,
              top: "0.62em",
              width: 6,
              height: 6,
              borderRadius: "50%",
              bgcolor: dark ? palette.accent : palette.accentInk,
            },
          }}
        >
          {item}
        </Typography>
      ))}
    </Box>
  );
}
