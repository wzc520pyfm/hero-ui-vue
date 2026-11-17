/**
 * Minimal, dependency-free syntax highlighter for demo sources.
 *
 * The official Hero UI docs highlight demo code with Shiki at build time via
 * Fumadocs. Our demos load their source at runtime through `import.meta.glob`,
 * so we tokenize the (small) SFC/TSX snippets with a tiny scanner instead of
 * pulling a full Shiki bundle into the client.
 *
 * Token classes are colored in the docs theme so the same markup reads on the
 * light demo panel and in dark mode.
 */

const KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "default",
  "const",
  "let",
  "var",
  "function",
  "return",
  "if",
  "else",
  "for",
  "while",
  "new",
  "class",
  "extends",
  "type",
  "interface",
  "async",
  "await",
  "of",
  "in",
  "true",
  "false",
  "null",
  "undefined",
]);

const TOKEN_RE = new RegExp(
  [
    "(?<comment><!--[\\s\\S]*?-->|/\\*[\\s\\S]*?\\*/|//[^\\n]*)",
    "(?<string>\"(?:[^\"\\\\\\n]|\\\\.)*\"|'(?:[^'\\\\\\n]|\\\\.)*'|`(?:[^`\\\\]|\\\\.)*`)",
    "(?<tag></?[A-Za-z][\\w.-]*|/>|>|</)",
    "(?<attr>[A-Za-z_][\\w.-]*(?==))",
    "(?<number>\\b\\d[\\w.]*\\b)",
    "(?<word>[A-Za-z_$][\\w$]*)",
  ].join("|"),
  "g",
);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function highlightCode(source: string): string {
  let out = "";
  let last = 0;
  TOKEN_RE.lastIndex = 0;
  for (let match = TOKEN_RE.exec(source); match; match = TOKEN_RE.exec(source)) {
    out += escapeHtml(source.slice(last, match.index));
    last = match.index + match[0].length;
    const groups = match.groups ?? {};
    const text = escapeHtml(match[0]);
    if (groups.comment) out += `<span class="tok-comment">${text}</span>`;
    else if (groups.string) out += `<span class="tok-string">${text}</span>`;
    else if (groups.tag) out += `<span class="tok-tag">${text}</span>`;
    else if (groups.attr) out += `<span class="tok-attr">${text}</span>`;
    else if (groups.number) out += `<span class="tok-number">${text}</span>`;
    else if (groups.word) {
      out += KEYWORDS.has(match[0])
        ? `<span class="tok-keyword">${text}</span>`
        : text;
    } else out += text;
  }
  out += escapeHtml(source.slice(last));
  return out;
}
