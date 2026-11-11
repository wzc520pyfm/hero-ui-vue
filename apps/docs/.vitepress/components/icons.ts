import { defineComponent, h, type PropType } from "vue";

const iconProps = {
  width: { type: [Number, String] as PropType<number | string>, default: 16 },
  height: { type: [Number, String] as PropType<number | string>, default: 16 },
  class: { type: String, default: undefined },
};

function createIcon(name: string, path: string, viewBox = "0 0 16 16") {
  return defineComponent({
    name,
    props: iconProps,
    setup(props) {
      return () =>
        h(
          "svg",
          {
            width: props.width,
            height: props.height,
            viewBox,
            fill: "currentColor",
            class: props.class,
            "aria-hidden": "true",
          },
          [h("path", { d: path, "fill-rule": "evenodd" })],
        );
    },
  });
}

// Simplified icon shapes for docs demos (not Gravity UI assets).
export const Plus = createIcon(
  "PlusIcon",
  "M8 2.5a.75.75 0 0 1 .75.75v4h4a.75.75 0 0 1 0 1.5h-4v4a.75.75 0 0 1-1.5 0v-4h-4a.75.75 0 0 1 0-1.5h4v-4A.75.75 0 0 1 8 2.5Z",
);
export const TrashBin = createIcon(
  "TrashIcon",
  "M6 2.5A1.5 1.5 0 0 1 7.5 1h1A1.5 1.5 0 0 1 10 2.5V3h3.25a.75.75 0 0 1 0 1.5H12.4l-.6 8.1A2 2 0 0 1 9.81 14.5H6.19A2 2 0 0 1 4.2 12.6L3.6 4.5H2.75a.75.75 0 0 1 0-1.5H6V2.5Zm1.5.5h1V3h-1V3Z",
);
export const Envelope = createIcon(
  "EnvelopeIcon",
  "M2 4.25A1.75 1.75 0 0 1 3.75 2.5h8.5A1.75 1.75 0 0 1 14 4.25v7.5A1.75 1.75 0 0 1 12.25 13.5h-8.5A1.75 1.75 0 0 1 2 11.75v-7.5Zm1.75-.25a.25.25 0 0 0-.25.25v.3l4.5 2.7 4.5-2.7v-.3a.25.25 0 0 0-.25-.25h-8.5ZM13 6.2 8.66 8.8a1.25 1.25 0 0 1-1.32 0L3 6.2v5.55c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25V6.2Z",
);
export const Globe = createIcon(
  "GlobeIcon",
  "M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM2.6 8a5 5 0 0 1 .4-1.9h2.13A11.3 11.3 0 0 0 5 8c0 .66.05 1.3.13 1.9H3a5 5 0 0 1-.4-1.9Zm1.16 3.4h1.86c.3 1.08.7 2 1.14 2.66A5.02 5.02 0 0 1 3.76 11.4Zm3.1-6.8H4.99A8.8 8.8 0 0 1 6.3 2.66 5.05 5.05 0 0 1 6.86 4.6Zm1.28 0c.17-.72.44-1.42.86-1.94.42.52.7 1.22.86 1.94H8.14Zm2.87 0h-1.86A8.8 8.8 0 0 0 9.7 2.66 5.05 5.05 0 0 1 11 4.6Zm0 1.5h2.13A5 5 0 0 1 13.4 8a5 5 0 0 1-.4 1.9h-2.13c.08-.6.13-1.24.13-1.9 0-.66-.05-1.3-.13-1.9Zm-1.3 5.3h1.86A5.02 5.02 0 0 1 9.76 14.06c-.44-.66-.84-1.58-1.14-2.66Zm-3.72 0c.3 1.08.7 2 1.14 2.66A5.02 5.02 0 0 1 3.76 11.4h1.86Z",
);
export const Paperclip = createIcon(
  "PaperclipIcon",
  "M5.2 8.8 9.4 4.6a2.3 2.3 0 0 1 3.25 3.25l-5.3 5.3a3.6 3.6 0 0 1-5.1-5.1l5.2-5.2a.75.75 0 0 1 1.06 1.06L3.31 9.11a2.1 2.1 0 0 0 2.97 2.97l5.3-5.3A.8.8 0 1 0 10.45 5.6L6.25 9.8a.75.75 0 1 1-1.06-1.06Z",
);
export const Person = createIcon(
  "PersonIcon",
  "M8 1.75a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5ZM3.5 12.3c0-1.7 2.1-2.8 4.5-2.8s4.5 1.1 4.5 2.8v.95A1.25 1.25 0 0 1 11.25 14.5h-6.5A1.25 1.25 0 0 1 3.5 13.25v-.95Z",
);
export const CircleFill = createIcon("CircleFillIcon", "M8 3.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z");
export const CircleCheckFill = createIcon(
  "CircleCheckFillIcon",
  "M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm2.78 4.72a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 1.06-1.06L7 9.94l2.72-2.72a.75.75 0 0 1 1.06 0Z",
);
export const Clock = createIcon(
  "ClockIcon",
  "M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM7.25 4.5a.75.75 0 0 1 1.5 0V8c0 .2-.08.39-.22.53l-2 2a.75.75 0 1 1-1.06-1.06l1.78-1.78V4.5Z",
);
export const Xmark = createIcon(
  "XmarkIcon",
  "M3.22 3.22a.75.75 0 0 1 1.06 0L8 6.94l3.72-3.72a.75.75 0 1 1 1.06 1.06L9.06 8l3.72 3.72a.75.75 0 1 1-1.06 1.06L8 9.06l-3.72 3.72a.75.75 0 1 1-1.06-1.06L6.94 8 3.22 4.28a.75.75 0 0 1 0-1.06Z",
);
export const ChevronDown = createIcon(
  "ChevronDownIcon",
  "M3.22 5.97a.75.75 0 0 1 1.06 0L8 9.69l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L3.22 7.03a.75.75 0 0 1 0-1.06Z",
);
export const CircleInfo = createIcon(
  "CircleInfoIcon",
  "M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM8.75 7a.75.75 0 0 0-1.5 0v3.5a.75.75 0 0 0 1.5 0V7ZM8 4.25a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z",
);
export const Check = createIcon(
  "CheckIcon",
  "M13.28 4.22a.75.75 0 0 1 0 1.06l-6.5 6.5a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 0 1 1.06-1.06L6.25 10.19l5.97-5.97a.75.75 0 0 1 1.06 0Z",
);
export const TriangleExclamation = createIcon(
  "WarningIcon",
  "M8.9 2.6a1 1 0 0 0-1.8 0L1.6 12.1A1 1 0 0 0 2.5 13.5h11a1 1 0 0 0 .9-1.4L8.9 2.6ZM8 6.25a.75.75 0 0 1 .75.75v2.5a.75.75 0 0 1-1.5 0V7A.75.75 0 0 1 8 6.25Zm0 5.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z",
);
export const Ban = createIcon(
  "BanIcon",
  "M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm4.03 2.47A5 5 0 0 1 4 12.03l8.03-8.06ZM12 3.97 3.97 12A5 5 0 0 1 12 3.97Z",
);
export const Heart = createIcon(
  "HeartIcon",
  "M8 13.4 3.2 8.9A3.4 3.4 0 1 1 8 4.3a3.4 3.4 0 1 1 4.8 4.6L8 13.4Z",
);
