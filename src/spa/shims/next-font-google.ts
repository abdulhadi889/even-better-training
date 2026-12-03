type FontOptions = {
  variable?: string;
  subsets?: string[];
  display?: string;
  weight?: string | string[];
};

function fontFactory(family: string) {
  return function loadFont(options: FontOptions = {}) {
    const variable = options.variable ?? "";
    return {
      className: "",
      variable,
      style: { fontFamily: family },
    };
  };
}

export const Sora = fontFactory("Sora, ui-sans-serif, system-ui, sans-serif");
export const Figtree = fontFactory("Figtree, ui-sans-serif, system-ui, sans-serif");
export const Inter = fontFactory("Inter, ui-sans-serif, system-ui, sans-serif");
export const Geist = fontFactory("Geist, ui-sans-serif, system-ui, sans-serif");
export const Geist_Mono = fontFactory("ui-monospace, monospace");
