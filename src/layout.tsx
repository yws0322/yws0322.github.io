import type { ReactNode } from "react";
import { Box } from "@mui/material";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { ScrollManager } from "./components/ScrollManager";
import { palette } from "./theme";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <ScrollManager />
      <Box
        component="a"
        href="#main"
        sx={{
          position: "absolute",
          left: 16,
          top: -80,
          zIndex: 2000,
          px: 2,
          py: 1,
          borderRadius: 999,
          bgcolor: palette.ink,
          color: palette.paper,
          fontSize: 14,
          textDecoration: "none",
          "&:focus": { top: 12 },
        }}
      >
        Skip to content
      </Box>
      <Header />
      <Box component="main" id="main" sx={{ flex: 1 }}>
        {children}
      </Box>
      <Footer />
    </Box>
  );
}
