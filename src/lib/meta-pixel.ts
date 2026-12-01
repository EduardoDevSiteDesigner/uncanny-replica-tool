import { canTrack, onConsentChange } from "@/lib/consent";

export const META_PIXEL_ID = "965823199430831";

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

/** Loads Meta's base code once and sends the first PageView. Only call after permission. */
function boot() {
  if (window.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq ??= fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
  fbq("track", "PageView");
}

async function sync() {
  const allowed = await canTrack("advertising");
  if (allowed) {
    const fresh = !window.fbq;
    boot();
    if (!fresh) window.fbq?.("consent", "grant");
  } else {
    window.fbq?.("consent", "revoke");
  }
  return allowed;
}

/** Starts the pixel where advertising measurement is permitted and follows later changes. */
export function initMetaPixel() {
  void sync();
  return onConsentChange(() => void sync());
}

/** Reports a quote request that was saved successfully. */
export async function trackLead(eventId: string) {
  if (await sync()) window.fbq?.("track", "Lead", {}, { eventID: eventId });
}

/** Both requested counters describe the same saved quote, not separate customers. */
export async function trackQuoteCompletion(eventId: string) {
  if (!(await sync())) return;
  window.fbq?.("track", "Lead", {}, { eventID: eventId });
  window.fbq?.("track", "CompleteRegistration", {}, { eventID: eventId });
}
