interface Palette {
  base: string;
  comment: string;
  keyword: string;
  string: string;
  fn: string;
  tag: string;
  bg: string;
}

/**
 * Muted docs highlighter used by the live HeroUI docs
 * (`apps/docs/src/lib/shiki-themes.ts`). Neutral text, with color kept for
 * keywords, strings, functions, and tags.
 */
function createTheme(name: string, type: "light" | "dark", palette: Palette) {
  return {
    name,
    type,
    bg: palette.bg,
    fg: palette.base,
    colors: { "editor.background": palette.bg, "editor.foreground": palette.base },
    settings: [
      { settings: { background: palette.bg, foreground: palette.base } },
      { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: palette.comment } },
      {
        scope: [
          "keyword",
          "storage",
          "storage.type",
          "storage.modifier",
          "keyword.control",
          "keyword.operator.new",
          "keyword.operator.expression",
          "variable.language.this",
        ],
        settings: { foreground: palette.keyword },
      },
      {
        scope: [
          "string",
          "string.quoted",
          "string.template",
          "punctuation.definition.string",
          "constant.numeric",
          "constant.language",
          "constant.character",
          "support.constant",
        ],
        settings: { foreground: palette.string },
      },
      {
        scope: [
          "entity.name.function",
          "support.function",
          "meta.function-call entity.name.function",
          "entity.other.attribute-name",
          "variable.function",
        ],
        settings: { foreground: palette.fn },
      },
      {
        scope: [
          "entity.name.tag",
          "support.class.component",
          "entity.name.type",
          "entity.name.class",
          "support.type",
          "support.class",
        ],
        settings: { foreground: palette.tag },
      },
      {
        scope: ["punctuation", "meta.brace", "keyword.operator", "variable", "meta.jsx.children"],
        settings: { foreground: palette.base },
      },
      {
        scope: ["support.type.property-name", "entity.other.attribute-name.class.css"],
        settings: { foreground: palette.fn },
      },
      {
        scope: ["support.constant.property-value", "keyword.other.unit"],
        settings: { foreground: palette.string },
      },
      { scope: ["markup.heading", "entity.name.section"], settings: { foreground: palette.tag } },
      { scope: ["markup.inline.raw", "markup.fenced_code"], settings: { foreground: palette.string } },
    ],
  };
}

export const docsLightTheme = createTheme("heroui-docs-light", "light", {
  base: "#52525B",
  bg: "#FBFBFB",
  comment: "#A1A1AA",
  fn: "#7C3AED",
  keyword: "#D6336C",
  string: "#0369A1",
  tag: "#18181B",
});

export const docsDarkTheme = createTheme("heroui-docs-dark", "dark", {
  base: "#A1A1AA",
  bg: "#0E0E10",
  comment: "#5C5C66",
  fn: "#C4B5FD",
  keyword: "#F38BA8",
  string: "#7CC4FF",
  tag: "#FAFAFA",
});
