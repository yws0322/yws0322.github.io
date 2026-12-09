import { Box, Typography } from "@mui/material";
import type { Entry } from "../../data/profile";
import { BulletList } from "../BulletList";
import { ExternalGlyph, TextLink } from "../TextLink";

/** One row of a CV-style list: dates on the left, details on the right. */
export function ExperienceItem({ organization, role, period, location, link, details }: Entry) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "168px minmax(0, 1fr)" },
        columnGap: 4,
        rowGap: 0.75,
        py: { xs: 3, md: 3.5 },
      }}
    >
      <Box>
        <Typography variant="overline" component="p" sx={{ color: "text.secondary" }}>
          {period}
        </Typography>
        {location && (
          <Typography
            variant="body2"
            sx={{ display: { xs: "none", sm: "block" }, color: "text.secondary", fontSize: 13 }}
          >
            {location}
          </Typography>
        )}
      </Box>
      <Box>
        <Typography variant="h4" component="h3">
          {link ? (
            <TextLink href={link}>
              {organization}
              <ExternalGlyph />
            </TextLink>
          ) : (
            organization
          )}
        </Typography>
        <Typography variant="body2" component="div" sx={{ color: "text.secondary", mt: 0.5 }}>
          {role}
          {location && (
            <Box component="span" sx={{ display: { sm: "none" } }}>
              {" "}
              · {location}
            </Box>
          )}
        </Typography>
        {details && details.length > 0 && <BulletList items={details} />}
      </Box>
    </Box>
  );
}
