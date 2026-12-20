import { displayFont, bodyFont } from "@/components/fonts/local";

/* Shared fonts for the v3 light screens (landing, sign in, dashboard).
   Exposed as CSS variables so each module can reference them. */
export { displayFont, bodyFont };

export const fontVars = `${displayFont.variable} ${bodyFont.variable}`;
