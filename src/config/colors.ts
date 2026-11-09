/** Category accents for Positive Futures Training */
export const categoryColors: Record<
  string,
  { from: string; to: string; soft: string; text: string; ring: string }
> = {
  employability: {
    from: "#1a365d",
    to: "#2b6cb0",
    soft: "#ebf4ff",
    text: "#1a365d",
    ring: "#63b3ed",
  },
  "social-care": {
    from: "#2f855f",
    to: "#276749",
    soft: "#f0fff4",
    text: "#276749",
    ring: "#68d391",
  },
  childcare: {
    from: "#d97706",
    to: "#b45309",
    soft: "#fff7ed",
    text: "#9a3412",
    ring: "#f6ad55",
  },
  "mandatory-compliance": {
    from: "#744210",
    to: "#975a16",
    soft: "#fffff0",
    text: "#744210",
    ring: "#d69e2e",
  },
  wellbeing: {
    from: "#6b46c1",
    to: "#553c9a",
    soft: "#faf5ff",
    text: "#553c9a",
    ring: "#b794f4",
  },
};

export const defaultCategoryColor = {
  from: "#1a365d",
  to: "#d97706",
  soft: "#f7f9fc",
  text: "#1a365d",
  ring: "#d97706",
};

export function getCategoryColor(slug: string) {
  return categoryColors[slug] ?? defaultCategoryColor;
}

export const whyColors = [
  { bg: "#ebf4ff", icon: "#1a365d" },
  { bg: "#f0fff4", icon: "#2f855f" },
  { bg: "#fff7ed", icon: "#d97706" },
  { bg: "#fffff0", icon: "#975a16" },
] as const;

export const stepColors = [
  { bg: "#1a365d", soft: "#ebf4ff" },
  { bg: "#d97706", soft: "#fff7ed" },
  { bg: "#2f855f", soft: "#f0fff4" },
] as const;

export const planAccents = {
  free: { border: "#94a3b8", button: "#475569", soft: "#f8fafc" },
  essential: { border: "#63b3ed", button: "#2b6cb0", soft: "#ebf4ff" },
  pro: { border: "#68d391", button: "#2f855f", soft: "#f0fff4" },
  business: { border: "#f6ad55", button: "#d97706", soft: "#fff7ed" },
} as const;
