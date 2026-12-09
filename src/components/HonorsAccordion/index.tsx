import { useId, useState } from "react";
import { Box, ButtonBase, Collapse, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import type { Award } from "../../data/profile";
import { palette } from "../../theme";
import { BulletList } from "../BulletList";
import { PillButton } from "../PillButton";
import { RuleList } from "../RuleList";

interface HonorsAccordionProps {
  awards: Award[];
  /** Index of the row that starts open, or null for none. */
  defaultOpen?: number | null;
}

/** Expandable award rows for a dark section. */
export function HonorsAccordion({ awards, defaultOpen = 0 }: HonorsAccordionProps) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <RuleList tone="dark">
      {awards.map((award, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <Box key={award.event}>
            <ButtonBase
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              sx={{
                width: "100%",
                display: "grid",
                gridTemplateColumns: { xs: "minmax(0, 1fr) 34px", sm: "110px minmax(0, 1fr) 34px" },
                columnGap: 3,
                alignItems: "start",
                textAlign: "left",
                py: 3,
                color: "inherit",
                "&:hover .award-title": { color: palette.accent },
                "&:hover .award-toggle": { borderColor: palette.accent },
                "&.Mui-focusVisible": { outline: `2px solid ${palette.accent}`, outlineOffset: 4 },
              }}
            >
              <Typography
                variant="overline"
                component="span"
                sx={{ display: { xs: "none", sm: "block" }, color: palette.nightMuted, pt: "3px" }}
              >
                {award.period}
              </Typography>
              <Box component="span" sx={{ display: "block" }}>
                <Typography
                  className="award-title"
                  variant="h4"
                  component="span"
                  sx={{ display: "block", transition: "color 160ms ease" }}
                >
                  {award.event}
                </Typography>
                {award.results.map((result) => (
                  <Typography
                    key={result}
                    variant="body2"
                    component="span"
                    sx={{ display: "block", color: palette.accent, mt: 0.5 }}
                  >
                    {result}
                  </Typography>
                ))}
                <Typography
                  variant="overline"
                  component="span"
                  sx={{ display: { xs: "block", sm: "none" }, color: palette.nightMuted, mt: 0.75 }}
                >
                  {award.period}
                </Typography>
              </Box>
              <Box
                component="span"
                aria-hidden
                className="award-toggle"
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  border: `1px solid ${palette.nightLine}`,
                  display: "grid",
                  placeItems: "center",
                  transition: "transform 220ms ease, border-color 160ms ease",
                  transform: isOpen ? "rotate(45deg)" : "none",
                }}
              >
                <AddIcon sx={{ fontSize: 18 }} />
              </Box>
            </ButtonBase>
            <Collapse in={isOpen} id={panelId}>
              <Box sx={{ pl: { sm: "134px" }, pr: { xs: 0, sm: 7 }, pb: 3.5 }}>
                {award.details && <BulletList items={award.details} tone="dark" />}
                {award.link && (
                  <Box sx={{ mt: 2.5 }}>
                    <PillButton href={award.link} size="sm" tone="dark">
                      Challenge page
                    </PillButton>
                  </Box>
                )}
              </Box>
            </Collapse>
          </Box>
        );
      })}
    </RuleList>
  );
}
