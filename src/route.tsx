import { Navigate, Route, Routes } from "react-router";
import { CVPage } from "./pages/CV";
import { MainPage } from "./pages/Main";
import { NotFoundPage } from "./pages/NotFound";

export function RouteComponent() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/cv" element={<CVPage />} />
      {/* Old address of the about page. */}
      <Route path="/aboutme" element={<Navigate to="/#about" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
