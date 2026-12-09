import type { ElementType, ReactNode } from "react";
import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { palette } from "../../theme";
import { mergeSx } from "../sx";

interface RuleListProps {
  children: ReactNode;
  tone?: "light" | "dark";
  component?: ElementType;
  sx?: SxProps<Theme>;
}

/** Stack of rows separated by thin horizontal rules. */
export function RuleList({ children, tone = "light", component = "div", sx }: RuleListProps) {
  const rule = `1px solid ${tone === "dark" ? palette.nightLine : palette.line}`;
  return (
    <Box
      component={component}
      sx={mergeSx(
        {
          listStyle: "none",
          m: 0,
          p: 0,
          "& > *": { borderTop: rule },
          "& > *:last-child": { borderBottom: rule },
        },
        sx,
      )}
    >
      {children}
    </Box>
  );
}
