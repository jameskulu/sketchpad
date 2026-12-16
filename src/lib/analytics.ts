export type AnalyticsParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function track(event: string, params: AnalyticsParams = {}): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;

  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    clean[key] = value;
  }

  window.gtag("event", event, clean);
}

export function trackOnce(flag: string, event: string, params: AnalyticsParams = {}): void {
  if (typeof window === "undefined") return;
  const w = window as Window & { __sketchpadTracked?: Record<string, boolean> };
  w.__sketchpadTracked ??= {};
  if (w.__sketchpadTracked[flag]) return;
  w.__sketchpadTracked[flag] = true;
  track(event, params);
}
