export const APPEARANCE_OPTIONS = [
  { label: "Normal", value: "normal", description: "Base clara", indicatorClass: "bg-[#0f9db0]" },
  { label: "Oscuro", value: "oscuro", description: "CRT nocturno", indicatorClass: "bg-[#f2a93b]" },
  { label: "Terminal verde", value: "amber-terminal", description: "Terminal neón", indicatorClass: "bg-[#39ff8f]" },
  { label: "Cyber magenta", value: "cyber-magenta", description: "Cyber retro", indicatorClass: "bg-[#ff2f92]" },
  { label: "Averno", value: "averno", description: "Rojo sobre negro", indicatorClass: "bg-[#f83f48]" },
] as const;

export type AppearanceMode = (typeof APPEARANCE_OPTIONS)[number]["value"];
export const DEFAULT_APPEARANCE: AppearanceMode = "normal";

export function isAppearance(value: unknown): value is AppearanceMode {
  return APPEARANCE_OPTIONS.some((option) => option.value === value);
}

export function portalPath(appearance: AppearanceMode): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/${appearance}.svg`;
}
