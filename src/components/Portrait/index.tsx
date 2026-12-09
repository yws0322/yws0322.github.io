import { Box } from "@mui/material";
import { profile } from "../../data/profile";

/** Small rounded portrait. */
export function Portrait() {
  return (
    <Box
      component="img"
      src={profile.photo}
      alt={`Portrait of ${profile.name}`}
      width={496}
      height={638}
      sx={{
        display: "block",
        width: { xs: 132, md: 156 },
        height: "auto",
        borderRadius: "14px",
      }}
    />
  );
}
