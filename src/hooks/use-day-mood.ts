import { useEffect } from "react";

// Sets a CSS variable `--mood` on <html>: 0 = cool/day, 1 = warm/evening.
// Applied once on mount — no mid-session transition.
export function useDayMood() {
  useEffect(() => {
    const h = new Date().getHours();
    const evening = h >= 17 && h < 23;
    document.documentElement.style.setProperty("--mood", evening ? "1" : "0");
    document.documentElement.dataset.mood = evening ? "evening" : "day";
  }, []);
}
