"use client";

import { useEffect } from "react";
import { LAST_SECTION_KEY } from "./green/engine";

/** Records which Section is open, so the Ball pops out of that Section's Cup back on the Green. */
export function RememberSection({ index }: { index: number }) {
  useEffect(() => {
    try {
      sessionStorage.setItem(LAST_SECTION_KEY, String(index));
    } catch {
      // storage unavailable: the Ball just starts in its usual spot
    }
  }, [index]);
  return null;
}
