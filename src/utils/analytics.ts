declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type MozrellaEvent =
  | 'service_page_view'
  | 'geo_page_view'
  | 'case_study_view'
  | 'contact_cta_click'
  | 'form_start'
  | 'form_success'
  | 'form_error';

export function trackEvent(event: MozrellaEvent, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event, ...params });
  }
}
