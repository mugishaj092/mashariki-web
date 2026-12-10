import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  // Light is the default; dark only when the visitor chose it.
  const [isLight, setIsLight] = useState(true);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("ml-theme") : null;
    const shouldLight = stored !== "dark";
    setIsLight(shouldLight);
    document.documentElement.classList.toggle("light", shouldLight);
    document.documentElement.classList.toggle("dark", !shouldLight);
  }, []);

  const toggle = () => {
    const nextLight = !isLight;
    setIsLight(nextLight);
    document.documentElement.classList.toggle("light", nextLight);
    document.documentElement.classList.toggle("dark", !nextLight);
    try {
      localStorage.setItem("ml-theme", nextLight ? "light" : "dark");
    } catch {
      // ignore
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 text-foreground/80 hover:text-foreground transition hover:border-foreground/30 active:scale-95 cursor-pointer"
    >
      {isLight ? <Moon className="h-4 w-4 text-emerald" /> : <Sun className="h-4 w-4 text-gold" />}
    </button>
  );
}
