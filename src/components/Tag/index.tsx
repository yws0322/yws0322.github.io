import type { ReactNode } from "react";
import { Box } from "@mui/material";
import { palette } from "../../theme";

/** Small neutral pill for topics. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        height: 24,
        px: 1.25,
        borderRadius: 999,
        bgcolor: palette.mist,
        color: "text.secondary",
        fontSize: 12,
        fontWeight: 500,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </Box>
  );
}
