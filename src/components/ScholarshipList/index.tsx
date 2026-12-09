import { Box, Typography } from "@mui/material";
import { scholarships } from "../../data/profile";
import { palette } from "../../theme";
import { RuleList } from "../RuleList";

export function ScholarshipList({ tone = "light" }: { tone?: "light" | "dark" }) {
  const muted = tone === "dark" ? palette.nightMuted : palette.muted;
  return (
    <Box sx={{ mt: { xs: 6, md: 8 } }}>
      <Typography variant="overline" component="h3" sx={{ color: muted, mb: 1.5 }}>
        Scholarships &amp; academic honors
      </Typography>
      <RuleList tone={tone} component="ul">
        {scholarships.map((item) => (
          <Box
            component="li"
            key={item.title}
            sx={{ display: "flex", justifyContent: "space-between", gap: 3, py: 1.75 }}
          >
            <Typography variant="body2">{item.title}</Typography>
            <Typography variant="body2" sx={{ color: muted, whiteSpace: "nowrap" }}>
              {item.period}
            </Typography>
          </Box>
        ))}
      </RuleList>
    </Box>
  );
}
