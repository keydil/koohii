export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://javanica-coffee.vercel.app";

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

function safeFbq(action: string, eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  if (params) {
    window.fbq(action, eventName, params);
  } else {
    window.fbq(action, eventName);
  }
}

export function trackPageView() {
  safeFbq("track", "PageView");
}

export function trackViewContent(payload: {
  id: string;
  name: string;
  category: string;
  value: number;
}) {
  safeFbq("track", "ViewContent", {
    content_ids: [payload.id],
    content_name: payload.name,
    content_category: payload.category,
    content_type: "product",
    currency: "IDR",
    value: payload.value,
  });
}

export function trackAddToCart(payload: {
  id: string;
  name: string;
  variant?: string;
  value: number;
  qty: number;
}) {
  safeFbq("track", "AddToCart", {
    content_ids: [payload.id],
    content_name: payload.variant ? `${payload.name} (${payload.variant})` : payload.name,
    content_type: "product",
    currency: "IDR",
    value: payload.value,
    num_items: payload.qty,
  });
}

export function trackInitiateCheckout(payload: {
  contentIds: string[];
  numItems: number;
  value: number;
}) {
  safeFbq("track", "InitiateCheckout", {
    content_ids: payload.contentIds,
    content_type: "product",
    currency: "IDR",
    num_items: payload.numItems,
    value: payload.value,
  });
}

export function trackContact(channel: string) {
  safeFbq("track", "Contact", { content_name: channel });
}
