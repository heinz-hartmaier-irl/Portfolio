"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    let stored = false;
    try { stored = window.localStorage.getItem("theme") === "dark"; } catch { stored = false; }
    document.documentElement.classList.toggle("dark", stored);
    const frame = window.requestAnimationFrame(() => setDark(stored));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try { window.localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* Storage is optional. */ }
    setDark(next);
  };

  return (
    <button type="button" className="site-setting" onClick={toggle} aria-pressed={dark}>
      {dark ? "LIGHT" : "DARK"}
    </button>
  );
}
