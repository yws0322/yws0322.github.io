import { useState } from "react";
import { Box, ButtonBase, Typography } from "@mui/material";
import type { NewsItem } from "../../data/profile";
import { pillSx } from "../PillButton";
import { mergeSx } from "../sx";
import { RuleList } from "../RuleList";

interface NewsListProps {
  items: NewsItem[];
  /** How many items to show before "Show all". */
  initial?: number;
}

export function NewsList({ items, initial = items.length }: NewsListProps) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, initial);

  return (
    <>
      <RuleList component="ul">
        {visible.map((item, index) => (
          <Box
            component="li"
            key={index}
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "110px minmax(0, 1fr)" },
              columnGap: 4,
              rowGap: 0.5,
              py: 2.5,
            }}
          >
            <Typography variant="overline" component="span" sx={{ color: "text.secondary", pt: { sm: "3px" } }}>
              {item.date}
            </Typography>
            <Typography variant="body1" component="span">
              {item.content}
            </Typography>
          </Box>
        ))}
      </RuleList>
      {items.length > initial && (
        <ButtonBase
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          sx={mergeSx(pillSx({ size: "sm", glyph: "none" }), { mt: 3 })}
        >
          {expanded ? "Show less" : `Show all ${items.length}`}
        </ButtonBase>
      )}
    </>
  );
}
