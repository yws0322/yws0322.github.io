import type { SxProps, Theme } from "@mui/material/styles";

/** Combine several `sx` values (objects, functions or arrays) into one. */
export function mergeSx(...parts: Array<SxProps<Theme> | undefined | false>): SxProps<Theme> {
  return parts.flatMap((part) => {
    if (!part) return [];
    return Array.isArray(part) ? part : [part];
  }) as SxProps<Theme>;
}
