declare module "@localSearchIndex" {
  const locales: Record<string, () => Promise<{ default: unknown }>>;
  export default locales;
}
