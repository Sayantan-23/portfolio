"use client";
import { useSyncExternalStore } from "react";

// The head script in app/layout.tsx sets data-theme before first paint; this reads and changes it.
const root = () => document.documentElement;
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const isDark = () => root().dataset.theme === "dark";

/** Whether the dark theme is on; the admin's toggle uses it too. */
export const useDarkTheme = () => useSyncExternalStore(subscribe, isDark, () => false);

export function toggleTheme() {
  const next = isDark() ? "light" : "dark";
  const apply = () => {
    root().dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !document.startViewTransition) return apply();
  // The new theme sweeps in as a quarter-circle growing from the top-right corner, near the switch.
  document.startViewTransition(apply).ready.then(() => {
    root().animate(
      { clipPath: ["inset(0 0 100% 100% round 0 0 0 100%)", "inset(0 0 -100% -100% round 0 0 0 100%)"] },
      { duration: 800, easing: "cubic-bezier(.7, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" },
    );
    });
}

export function ThemeSwitch() {
  const dark = useDarkTheme();
  return (
    <button className="theme icon-btn" type="button" aria-pressed={dark} onClick={toggleTheme}>
      <span className="sr">Dark theme</span>
      {/* four two-sided cards: the fronts together show a sun, the backs a crescent moon */}
      <span className="flip" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span className="card" key={i}>
            <span className="face f" />
            <span className="face b" />
          </span>
        ))}
      </span>
    </button>
  );
}
