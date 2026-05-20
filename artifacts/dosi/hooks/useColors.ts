import { useContext } from "react";
import { ThemeContext } from "@/context/ThemeContextExport";
import colors from "@/constants/colors";

export function useColors() {
  const { isDark } = useContext(ThemeContext);
  const palette = isDark && "dark" in colors
    ? (colors as Record<string, typeof colors.light>).dark
    : colors.light;
  return { ...palette, radius: colors.radius };
}
