import { Box } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { profile } from "../../data/profile";
import { palette } from "../../theme";

const LINKS = [
  { label: "GitHub", href: profile.links.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedInIcon },
  { label: "Email", href: `mailto:${profile.email}`, Icon: EmailOutlinedIcon },
];

/** Round black icon buttons. */
export function SocialLinks() {
  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      {LINKS.map(({ label, href, Icon }) => (
        <Box
          key={label}
          component="a"
          href={href}
          aria-label={label}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          sx={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            bgcolor: palette.ink,
            color: palette.paper,
            display: "grid",
            placeItems: "center",
            transition: "background-color 160ms ease",
            "&:hover": { bgcolor: palette.accentInk },
          }}
        >
          <Icon sx={{ fontSize: 17 }} />
        </Box>
      ))}
    </Box>
  );
}
