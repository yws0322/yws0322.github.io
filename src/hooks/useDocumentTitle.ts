import { useEffect } from "react";
import { profile } from "../data/profile";

/** Set the browser tab title for the current page. */
export function useDocumentTitle(page?: string) {
  useEffect(() => {
    document.title = page ? `${page} · ${profile.name}` : profile.name;
  }, [page]);
}
