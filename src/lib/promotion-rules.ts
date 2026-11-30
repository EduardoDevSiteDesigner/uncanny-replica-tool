export const DECEMBER_OFFERS = {
  freeAbadas: { minimumAbadas: 71, bonusQuantity: 10 },
  discounts: [
    { minimumAbadas: 101, percent: 15, freeEstandarte: false },
    { minimumAbadas: 201, percent: 20, freeEstandarte: false },
    { minimumAbadas: 501, percent: 25, freeEstandarte: false },
    { minimumAbadas: 1001, percent: 25, freeEstandarte: true },
  ],
  maximumDiscount: 25,
  headbands: { minimumQuantity: 10, unitPrice: 5 },
} as const;

export function getAbadaOffer(quantity: number) {
  const discount = [...DECEMBER_OFFERS.discounts].reverse().find((offer) => quantity >= offer.minimumAbadas);
  return {
    bonusAbadas: quantity >= DECEMBER_OFFERS.freeAbadas.minimumAbadas ? DECEMBER_OFFERS.freeAbadas.bonusQuantity : 0,
    discountPercent: discount?.percent ?? 0,
    freeEstandarte: discount?.freeEstandarte ?? false,
  };
}