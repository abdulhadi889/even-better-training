export type SeasonalOffer = {
  id: string;
  occasion: string;
  discount: string;
  message: string;
  endsLabel: string;
  /** Instant the offer stops. The next offer in this list takes over automatically. */
  endsAt: string;
  href: string;
};

/**
 * One live offer at a time, in date order.
 * Christmas runs until the end of Christmas Day, then New Year, Valentine's Day,
 * and Easter take over. Edit the discount, message, or end date here for the next occasion.
 */
export const seasonalOffers: SeasonalOffer[] = [
  {
    id: "christmas-2026",
    occasion: "Christmas",
    discount: "25%",
    message: "A Christmas present from us",
    endsLabel: "Offer ends Christmas Day",
    endsAt: "2026-12-25T23:59:59.000Z",
    href: "/courses",
  },
  {
    id: "new-year-2027",
    occasion: "New Year",
    discount: "25%",
    message: "A New Year present from us",
    endsLabel: "Offer ends New Year's Day",
    endsAt: "2027-01-01T23:59:59.000Z",
    href: "/courses",
  },
  {
    id: "valentines-2027",
    occasion: "Valentine's Day",
    discount: "25%",
    message: "A Valentine's present from us",
    endsLabel: "Offer ends Valentine's Day",
    endsAt: "2027-02-14T23:59:59.000Z",
    href: "/courses",
  },
  {
    id: "easter-2027",
    occasion: "Easter",
    discount: "25%",
    message: "An Easter present from us",
    endsLabel: "Offer ends Easter Sunday",
    endsAt: "2027-03-28T22:59:59.000Z",
    href: "/courses",
  },
];

export function pickOffer(now: number) {
  return seasonalOffers.find((offer) => Date.parse(offer.endsAt) > now) ?? null;
}
