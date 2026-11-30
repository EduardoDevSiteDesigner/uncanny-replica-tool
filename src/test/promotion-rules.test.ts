import { describe, expect, it } from "vitest";
import { DECEMBER_OFFERS, getAbadaOffer } from "@/lib/promotion-rules";

describe("December carnival offers", () => {
  it("gives ten free abadas only above seventy", () => {
    expect(getAbadaOffer(70).bonusAbadas).toBe(0);
    expect(getAbadaOffer(71).bonusAbadas).toBe(10);
    expect(getAbadaOffer(1000).bonusAbadas).toBe(10);
  });
  it("gives fifteen percent only above one hundred", () => {
    expect(getAbadaOffer(100).discountPercent).toBe(0);
    expect(getAbadaOffer(101).discountPercent).toBe(15);
  });
  it("gives twenty percent only above two hundred", () => {
    expect(getAbadaOffer(200).discountPercent).toBe(15);
    expect(getAbadaOffer(201).discountPercent).toBe(20);
  });
  it("gives the maximum twenty-five percent only above five hundred", () => {
    expect(getAbadaOffer(500).discountPercent).toBe(20);
    expect(getAbadaOffer(501).discountPercent).toBe(25);
    expect(getAbadaOffer(10000).discountPercent).toBe(DECEMBER_OFFERS.maximumDiscount);
    expect(DECEMBER_OFFERS.maximumDiscount).toBe(25);
  });
  it("adds a free estandarte only above one thousand, keeping twenty-five percent", () => {
    expect(getAbadaOffer(1000).freeEstandarte).toBe(false);
    expect(getAbadaOffer(1001)).toMatchObject({ freeEstandarte: true, discountPercent: 25 });
  });
  it("prices headbands at five reais with a minimum of ten units", () => {
    expect(DECEMBER_OFFERS.headbands.minimumQuantity).toBe(10);
    expect(DECEMBER_OFFERS.headbands.unitPrice).toBe(5);
    expect(DECEMBER_OFFERS.headbands.unitPrice * DECEMBER_OFFERS.headbands.minimumQuantity).toBe(50);
  });
});