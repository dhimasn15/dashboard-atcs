"use client";

import { useTheme } from "next-themes";
import { MoonOutline, SunOutline } from "solar-icon-set";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <Button
      aria-label="Toggle theme"
      variant="outline"
      className="h-10 w-10 px-0"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? <SunOutline size={20} /> : <MoonOutline size={20} />}
    </Button>
  );
}
