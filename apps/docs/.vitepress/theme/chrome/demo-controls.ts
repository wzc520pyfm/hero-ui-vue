/**
 * Prop controls for docs demos. Adapted from the official HeroUI docs
 * `lib/demo-controls.ts` (Apache-2.0) so the panel and the printed Vue source
 * stay in sync. Free of Vue so it can be unit tested on its own.
 */

export type DemoControlValue = boolean | string | number | undefined;

export type DemoControlValues = Record<string, DemoControlValue>;

type EnumOptions = readonly string[] | { by: string; options: Readonly<Record<string, readonly string[]>> };

export type DemoControl =
  | { type: "boolean"; default?: boolean; initial?: boolean }
  | {
      type: "enum";
      options: EnumOptions;
      default?: string;
      initial?: string;
      required?: boolean;
      distinctFrom?: string;
    }
  | { type: "string"; default?: string; initial?: string; placeholder?: string }
  | { type: "number"; default?: number; initial?: number; min?: number; max?: number; step?: number };

export type DemoControls = Record<string, DemoControl>;

type EnumControl = Extract<DemoControl, { type: "enum" }>;

export function getInitialControlValues(controls: DemoControls): DemoControlValues {
  return Object.fromEntries(
    Object.entries(controls).map(([name, control]) => [name, control.initial ?? control.default]),
  );
}

export function getEnumOptions(control: EnumControl, values: DemoControlValues): readonly string[] {
  const { distinctFrom, options } = control;
  const list = "by" in options ? (options.options[String(values[options.by])] ?? []) : options;
  return distinctFrom ? list.filter((option) => option !== values[distinctFrom]) : list;
}

export function isUnsettable(control: EnumControl): boolean {
  return control.default === undefined && !control.required;
}

export function setControlValue(
  controls: DemoControls,
  values: DemoControlValues,
  name: string,
  value: DemoControlValue,
): DemoControlValues {
  const next = { ...values, [name]: value };
  for (const [prop, control] of Object.entries(controls)) {
    if (control.type !== "enum") continue;
    const current = next[prop];
    const options = getEnumOptions(control, next);
    if (current === undefined || options.includes(String(current))) continue;
    next[prop] =
      control.default !== undefined && options.includes(control.default)
        ? control.default
        : control.required
          ? options[0]
          : undefined;
  }
  return next;
}

/** Props that differ from the control default, which is what the preview and the source show. */
export function getChangedProps(controls: DemoControls, values: DemoControlValues): DemoControlValues {
  const changed: DemoControlValues = {};
  for (const [name, control] of Object.entries(controls)) {
    const value = values[name];
    const fallback = control.type === "boolean" ? (control.default ?? false) : control.default;
    if (value === undefined || value === "" || value === fallback) continue;
    if (control.type === "number" && Number.isNaN(value)) continue;
    changed[name] = value;
  }
  return changed;
}

function attrNames(name: string): string[] {
  const kebab = name.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
  return name === kebab ? [name] : [name, kebab];
}

function stripAttr(attrs: string, name: string): string {
  const names = attrNames(name).join("|");
  return attrs.replace(new RegExp(`\\s+:?(?:${names})(?:="[^"]*"|='[^']*')?`, "g"), "");
}

function printAttr(name: string, value: DemoControlValue): string {
  if (typeof value === "string") return ` ${name}="${value}"`;
  return ` :${name}="${value}"`;
}

/**
 * Write the current control props onto every opening tag of the demo's root
 * component inside `<template>`, replacing an existing binding of the same prop.
 */
export function applyPropsToSource(source: string, props: DemoControlValues): string {
  const names = Object.keys(props);
  if (!names.length) return source;
  const template = source.match(/<template>([\s\S]*?)<\/template>/);
  if (!template) return source;
  let body = template[1];
  const root = body.match(/<([A-Z][\w]*)(?![\w.])/);
  if (!root) return source;
  const tag = root[1];
  const tagRe = new RegExp(`<${tag}(?![\\w.])([^>]*?)(\\/?)>`, "g");
  body = body.replace(tagRe, (_full, attrs: string, self: string) => {
    let next = attrs;
    for (const name of names) next = stripAttr(next, name);
    for (const name of names) next += printAttr(name, props[name]);
    return `<${tag}${next}${self}>`;
  });
  return source.replace(template[1], body);
}
