import { Fragment, type ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { profile } from "../../data/profile";
import { palette } from "../../theme";
import { mergeSx } from "../sx";

function Me({ children }: { children: ReactNode }) {
  return (
    <Box
      component="span"
      sx={{
        color: "text.primary",
        fontWeight: 600,
        background: `linear-gradient(transparent 58%, ${palette.accent} 58%)`,
      }}
    >
      {children}
    </Box>
  );
}

/** Highlight my name wherever it appears in a string. */
function withMe(text: string): ReactNode {
  const parts = text.split(profile.name);
  return parts.map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <Me>{profile.name}</Me>}
      {part}
    </Fragment>
  ));
}

interface AuthorsProps {
  authors: string[];
  note?: string;
  sx?: SxProps<Theme>;
}

/** Author list with my own name highlighted. */
export function Authors({ authors, note, sx }: AuthorsProps) {
  return (
    <Typography variant="body2" sx={mergeSx({ color: "text.secondary" }, sx)}>
      {authors.map((author, index) => (
        <Fragment key={author}>
          {index > 0 && ", "}
          {author.replace(/\*$/, "") === profile.name ? <Me>{author}</Me> : author}
        </Fragment>
      ))}
      {note && <>, {withMe(note)}</>}
    </Typography>
  );
}
