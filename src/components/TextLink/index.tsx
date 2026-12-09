import type { ReactNode } from "react";
import { Link as MuiLink } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { Link as RouterLink } from "react-router";
import { palette } from "../../theme";
import { mergeSx } from "../sx";

export const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

const newTab = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

interface TextLinkProps {
  href: string;
  children: ReactNode;
  sx?: SxProps<Theme>;
}

/** Inline link with a soft pink underline that darkens on hover. */
export function TextLink({ href, children, sx }: TextLinkProps) {
  const style = mergeSx(
    {
      color: "inherit",
      textDecorationLine: "underline",
      textDecorationColor: palette.accentDeep,
      textDecorationThickness: "0.1em",
      textUnderlineOffset: "0.2em",
      transition: "text-decoration-color 160ms ease",
      "&:hover": { textDecorationColor: "currentColor" },
    },
    sx,
  );

  if (isExternal(href)) {
    return (
      <MuiLink href={href} underline="always" sx={style} {...newTab(href)}>
        {children}
      </MuiLink>
    );
  }
  return (
    <MuiLink component={RouterLink} to={href} underline="always" sx={style}>
      {children}
    </MuiLink>
  );
}

/** Small ↗ after a link that leaves the site. */
export function ExternalGlyph() {
  return (
    <span aria-hidden style={{ display: "inline-block", marginLeft: "0.3em", fontSize: "0.8em" }}>
      ↗
    </span>
  );
}

export { newTab };
