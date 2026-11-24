type TableRule = (
  tokens: unknown[],
  idx: number,
  options: unknown,
  env: unknown,
  self: { renderToken: (tokens: unknown[], idx: number, options: unknown) => string },
) => string;

/**
 * Official docs wrap each markdown table in an overflow container so a wide
 * API table scrolls inside the page instead of stretching the viewport.
 */
export function tableScrollPlugin(md: { renderer: { rules: Record<string, TableRule | undefined> } }): void {
  const open = md.renderer.rules.table_open;
  const close = md.renderer.rules.table_close;
  md.renderer.rules.table_open = (tokens, idx, options, env, self) => {
    const inner = open ? open(tokens, idx, options, env, self) : self.renderToken(tokens, idx, options);
    return `<div class="doc-table-scroll">${inner}`;
  };
  md.renderer.rules.table_close = (tokens, idx, options, env, self) => {
    const inner = close ? close(tokens, idx, options, env, self) : self.renderToken(tokens, idx, options);
    return `${inner}</div>`;
  };
}
