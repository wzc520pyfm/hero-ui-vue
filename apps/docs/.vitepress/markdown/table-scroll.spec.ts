import { describe, expect, it } from "vitest";
import { tableScrollPlugin } from "./table-scroll";

describe("markdown table scroll wrapper", () => {
  it("wraps the default table tokens so wide tables scroll inside the page", () => {
    const rules: Record<string, ((...args: unknown[]) => string) | undefined> = {};
    tableScrollPlugin({ renderer: { rules } });
    const self = {
      renderToken: () => "<table>",
    };
    const open = rules.table_open?.( [], 0, {}, {}, self);
    self.renderToken = () => "</table>";
    const close = rules.table_close?.([], 0, {}, {}, self);
    expect(open).toBe('<div class="doc-table-scroll"><table>');
    expect(close).toBe("</table></div>");
  });
});
