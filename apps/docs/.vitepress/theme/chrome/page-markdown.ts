const rawPages = import.meta.glob(["../../../vue/**/*.md", "../../../zh/**/*.md"], {
  query: "?raw",
  import: "default",
});

function pageFile(path: string): string | undefined {
  const bare = path.replace(/^\/docs(?=\/)/, "").replace(/\.html$/, "").replace(/\/$/, "");
  const suffix = `${bare}.md`;
  return Object.keys(rawPages).find((key) => key.endsWith(suffix));
}

/** Raw Vue/Chinese markdown for the current docs route, including frontmatter. */
export async function loadPageMarkdown(path: string): Promise<string | null> {
  const key = pageFile(path);
  if (!key) return null;
  const loaded = await (rawPages[key] as () => Promise<string>)();
  return loaded;
}
