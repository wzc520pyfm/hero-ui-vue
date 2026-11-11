import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = resolve(root, "apps/docs/.vitepress/dist");
const target = resolve(root, "apps/playground/dist/docs");

if (!existsSync(source)) {
  throw new Error(`VitePress output not found: ${source}`);
}

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
cpSync(source, target, { recursive: true });
console.log(`Copied docs to ${target}`);
