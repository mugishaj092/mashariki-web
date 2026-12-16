import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouterState } from "@tanstack/react-router";

// Lets the header tell the hero that a menu is open, so the slideshow can pause.
let menuOpen = false;
const listeners = new Set<() => void>();

export function setMenuOpen(next: boolean) {
  if (next === menuOpen) return;
  menuOpen = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useMenuOpen() {
  return useSyncExternalStore(
    subscribe,
    () => menuOpen,
    () => false,
  );
}

/**
 * True on the home page until the visitor has scrolled further than `limit` pixels.
 * Without a limit it stays true while the hero is still on screen.
 */
export function useOverHero(limit?: number) {
  const isHome = useRouterState({ select: (state) => state.location.pathname === "/" });
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > (limit ?? window.innerHeight - 100));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome, limit]);

  return isHome && !pastHero;
}

export function useTheme() {
  // Light is the default; dark only when the visitor chose it.
  const [isLight, setIsLight] = useState(true);

  useEffect(() => {
    setIsLight(localStorage.getItem("ml-theme") !== "dark");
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

  return { isLight, toggle };
}
