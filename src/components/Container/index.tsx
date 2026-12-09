import { Box, type BoxProps } from "@mui/material";
import { mergeSx } from "../sx";

/** Centered page column with responsive side padding. */
export function Container({ sx, ...props }: BoxProps) {
  return (
    <Box
      {...props}
      sx={mergeSx(
        { width: "100%", maxWidth: 1240, mx: "auto", px: { xs: 3, sm: 5, md: 7 } },
        sx,
      )}
    />
  );
}
