import localFont from "next/font/local";

/* Self-hosted Inter and Space Grotesk (variable, latin; SIL OFL 1.1).
   Bundled so builds never depend on fetching Google Fonts. */

// v3 light screens (landing, sign in, dashboard, shell)
export const displayFont = localFont({
  src: "./space-grotesk-latin-wght.woff2",
  weight: "300 700",
  display: "swap",
  variable: "--fl-display",
});

export const bodyFont = localFont({
  src: "./inter-latin-wght.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--fl-body",
});

// Legacy module screens (orders, stock, deliveries, settings)
export const legacyDisplayFont = localFont({
  src: "./space-grotesk-latin-wght.woff2",
  weight: "300 700",
  display: "swap",
  variable: "--font-display",
});

export const legacyBodyFont = localFont({
  src: "./inter-latin-wght.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-body",
});
