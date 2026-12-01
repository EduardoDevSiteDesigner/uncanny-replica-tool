import { beforeEach, describe, expect, it, vi } from "vitest";

const canTrack = vi.fn();
vi.mock("@/lib/consent", () => ({ canTrack: (...a: unknown[]) => canTrack(...a), onConsentChange: () => () => {} }));

import { META_PIXEL_ID, trackLead, trackQuoteCompletion } from "@/lib/meta-pixel";

const pixelScripts = () => document.head.querySelectorAll('script[src*="fbevents.js"]').length;

describe("meta pixel", () => {
  beforeEach(() => {
    delete window.fbq;
    delete window._fbq;
    document.head.innerHTML = "";
    canTrack.mockReset();
  });

  it("does not load or send anything without advertising permission", async () => {
    canTrack.mockResolvedValue(false);
    await trackLead("evt-1");
    expect(window.fbq).toBeUndefined();
    expect(pixelScripts()).toBe(0);
  });

  it("loads once and reports the lead with its event id when permitted", async () => {
    canTrack.mockResolvedValue(true);
    await trackLead("evt-1");
    await trackLead("evt-2");
    expect(pixelScripts()).toBe(1);
    const queue = window.fbq?.queue as unknown[][];
    expect(queue[0]).toEqual(["init", META_PIXEL_ID, {}, { agent: "lovable" }]);
    expect(queue.filter((c) => c[1] === "Lead").map((c) => (c[3] as { eventID: string }).eventID)).toEqual(["evt-1", "evt-2"]);
  });

  it("reports one Lead and one CompleteRegistration for a permitted completed quote", async () => {
    canTrack.mockResolvedValue(true);
    await trackQuoteCompletion("quote-1");
    const queue = window.fbq?.queue as unknown[][];
    expect(queue.filter((c) => c[1] === "Lead")).toEqual([["track", "Lead", {}, { eventID: "quote-1" }]]);
    expect(queue.filter((c) => c[1] === "CompleteRegistration")).toEqual([["track", "CompleteRegistration", {}, { eventID: "quote-1" }]]);
  });

  it("blocks both completed quote events when advertising is not permitted", async () => {
    canTrack.mockResolvedValue(false);
    await trackQuoteCompletion("quote-1");
    expect(window.fbq).toBeUndefined();
    expect(pixelScripts()).toBe(0);
  });

  it("revokes permission without sending completion events after withdrawal", async () => {
    canTrack.mockResolvedValue(true);
    await trackLead("earlier-quote");
    canTrack.mockResolvedValue(false);
    await trackQuoteCompletion("blocked-quote");
    const queue = window.fbq?.queue as unknown[][];
    expect(queue).toContainEqual(["consent", "revoke"]);
    expect(queue.filter((c) => c[1] === "CompleteRegistration")).toHaveLength(0);
    expect(queue.filter((c) => c[1] === "Lead")).toHaveLength(1);
  });
});
