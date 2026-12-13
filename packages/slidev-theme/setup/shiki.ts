const v = (name: string) => `var(--color-syntax-${name})`;

// One theme for both modes: every color is a custom property that tokens.css switches per mode.
export default () => ({
  theme: {
    name: "presentations",
    type: "dark",
    colors: {
      "editor.background": "var(--color-code-bg)",
      "editor.foreground": "var(--color-code-fg)",
    },
    settings: [
      { settings: { foreground: "var(--color-code-fg)" } },
      {
        scope: ["comment", "punctuation.definition.comment"],
        settings: { foreground: v("comment") },
      },
      {
        scope: ["keyword", "storage", "keyword.operator.new"],
        settings: { foreground: v("keyword") },
      },
      {
        scope: ["string", "string.quoted"],
        settings: { foreground: v("string") },
      },
      {
        scope: ["constant.numeric", "constant.language"],
        settings: { foreground: v("number") },
      },
      {
        scope: [
          "entity.name.function",
          "support.function",
          "meta.function-call",
        ],
        settings: { foreground: v("function") },
      },
      {
        scope: ["entity.name.type", "support.type", "entity.name.class"],
        settings: { foreground: v("type") },
      },
    ],
  },
});
