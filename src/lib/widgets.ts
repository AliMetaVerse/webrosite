import { promises as fs } from "fs";
import path from "path";
import { normalizeWidgets } from "./widget-slots";

export type WidgetPadding = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

// A single injectable snippet. `code` is raw HTML + <script> that gets injected
// into the page (e.g. a third-party survey/chat embed: Typeform, Intercom,
// Crisp, SurveyMonkey, or a Webropol iframe popup).
//
// There is one per display type (see widget-slots.ts): `id` is the type and
// only one is `enabled` at a time. `scroll` and `padding` (px per side;
// negative = crop that edge) are applied to the snippet's <iframe> when it is
// injected.
export type Widget = {
  id: string;
  name: string;
  code: string;
  enabled: boolean;
  scroll: boolean;
  padding: WidgetPadding;
};

// Server-side store. Served to every visitor; commit data/widgets.json to ship
// changes, or edit it live through the header settings panel.
export const WIDGETS_PATH = path.join(process.cwd(), "data", "widgets.json");

// Reading the file is an async fs op, so this opts the route into dynamic
// rendering — saved changes show up on the next request.
export async function readWidgets(): Promise<Widget[]> {
  try {
    const raw = await fs.readFile(WIDGETS_PATH, "utf8");
    return normalizeWidgets(JSON.parse(raw));
  } catch {
    return normalizeWidgets(null);
  }
}
