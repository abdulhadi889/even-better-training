/** Category accents for Even Better Training Ltd — teal / tangerine system */
export const categoryColors: Record<
  string,
  { from: string; to: string; soft: string; text: string; ring: string }
> = {
  employability: {
    from: "#0f766e",
    to: "#14b8a6",
    soft: "#042f2e",
    text: "#5eead4",
    ring: "#2dd4bf",
  },
  "social-care": {
    from: "#115e59",
    to: "#0d9488",
    soft: "#042f2e",
    text: "#5eead4",
    ring: "#14b8a6",
  },
  childcare: {
    from: "#ea580c",
    to: "#f97316",
    soft: "#431407",
    text: "#fdba74",
    ring: "#fb923c",
  },
  "mandatory-compliance": {
    from: "#134e4a",
    to: "#f97316",
    soft: "#0f172a",
    text: "#fdba74",
    ring: "#f97316",
  },
  wellbeing: {
    from: "#0f766e",
    to: "#38bdf8",
    soft: "#0b1220",
    text: "#7dd3fc",
    ring: "#38bdf8",
  },
};

export const defaultCategoryColor = {
  from: "#0f766e",
  to: "#f97316",
  soft: "#0b1220",
  text: "#5eead4",
  ring: "#f97316",
};

export function getCategoryColor(slug: string) {
  return categoryColors[slug] ?? defaultCategoryColor;
}

export const whyColors = [
  { bg: "#042f2e", icon: "#14b8a6" },
  { bg: "#431407", icon: "#f97316" },
  { bg: "#0f172a", icon: "#2dd4bf" },
  { bg: "#134e4a", icon: "#fb923c" },
] as const;

export const stepColors = [
  { bg: "#0f766e", soft: "#042f2e" },
  { bg: "#f97316", soft: "#431407" },
  { bg: "#14b8a6", soft: "#042f2e" },
] as const;

export const planAccents = {
  free: { border: "#64748b", button: "#475569", soft: "#0f172a" },
  essential: { border: "#14b8a6", button: "#0f766e", soft: "#042f2e" },
  pro: { border: "#f97316", button: "#ea580c", soft: "#431407" },
  business: { border: "#2dd4bf", button: "#115e59", soft: "#042f2e" },
} as const;
