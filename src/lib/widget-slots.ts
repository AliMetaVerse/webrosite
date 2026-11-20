import type { Widget, WidgetPadding } from "./widgets";

// The config is exactly three slots, one per display type, and at most one of
// them is live at a time. They are stored as ordinary Widget entries whose `id`
// is the display type, so data/widgets.json keeps its array shape.
export const DISPLAY_TYPES = ["popover", "corner", "embedded"] as const;
export type DisplayType = (typeof DISPLAY_TYPES)[number];

export const DISPLAY_LABELS: Record<DisplayType, string> = {
  popover: "Popover window",
  corner: "Bottom corner",
  embedded: "Embedded survey",
};

export const PADDING_SIDES = ["top", "right", "bottom", "left"] as const;
// Spacing runs from -MAX_PADDING to +MAX_PADDING px per side: positive values
// pad the survey frame, negative values pull it outward and crop that edge.
export const MAX_PADDING = 80;

export function isDisplayType(value: string): value is DisplayType {
  return (DISPLAY_TYPES as readonly string[]).includes(value);
}

// Best guess for snippets saved before slots existed (free-form ids).
function guessType(code: string): DisplayType {
  if (!/position\s*:\s*fixed/i.test(code)) return "embedded";
  return /justify-content\s*:\s*flex-end/i.test(code) ? "corner" : "popover";
}

function toPadding(value: unknown): WidgetPadding {
  const raw = (value && typeof value === "object" ? value : {}) as Record<
    string,
    unknown
  >;
  const side = (key: string) => {
    const n = Math.round(Number(raw[key]));
    return Number.isFinite(n)
      ? Math.min(MAX_PADDING, Math.max(-MAX_PADDING, n))
      : 0;
  };
  return {
    top: side("top"),
    right: side("right"),
    bottom: side("bottom"),
    left: side("left"),
  };
}

// Turns anything (parsed JSON from data/widgets.json or localStorage) into the
// three slots, in DISPLAY_TYPES order, with at most one enabled. Entries saved
// before slots existed are filed under their guessed type.
export function normalizeWidgets(value: unknown): Widget[] {
  const list: Widget[] = Array.isArray(value)
    ? value
        .filter(
          (w): w is Record<string, unknown> => !!w && typeof w === "object",
        )
        .map((w) => ({
          id: String(w.id ?? ""),
          name: String(w.name ?? ""),
          code: String(w.code ?? ""),
          enabled: Boolean(w.enabled),
          // Scrollbar is shown unless explicitly switched off.
          scroll: w.scroll !== false,
          padding: toPadding(w.padding),
        }))
        .filter((w) => w.id)
    : [];

  const slots = new Map<DisplayType, Widget>();
  for (const w of list) {
    const type = isDisplayType(w.id) ? w.id : guessType(w.code);
    const prev = slots.get(type);
    if (!prev || !prev.code.trim() || (w.enabled && !prev.enabled)) {
      slots.set(type, w);
    }
  }

  let live = false;
  return DISPLAY_TYPES.map((type) => {
    const w = slots.get(type);
    const enabled = !!w?.enabled && !live;
    if (enabled) live = true;
    return {
      id: type,
      name: DISPLAY_LABELS[type],
      code: w?.code ?? "",
      enabled,
      scroll: w?.scroll ?? true,
      padding: w?.padding ?? toPadding(null),
    };
  });
}
