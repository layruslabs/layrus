export type StudioAsset = {
  file: string;
  title: string;
  description: string;
  category: string;
  meta: string;
};

/**
 * The files are copied into private/brand-assets by hand from
 * ../brand/standalone/ after a rebuild. Keeping the manifest explicit means
 * the asset route can allow-list every file instead of trusting a path from
 * the URL.
 */
export const STUDIO_ASSETS: StudioAsset[] = [
  {
    file: "01-letterhead.html",
    title: "Letterhead",
    description:
      "The Layrus letterhead with editable letter content, A4 pagination and print/PDF output.",
    category: "Letterhead",
    meta: "A4 · 210 × 297 mm",
  },
  {
    file: "01-letterhead-blank.html",
    title: "Blank Letterhead",
    description:
      "A blank letterhead for typing a letter from scratch, with the same A4 pagination and print flow.",
    category: "Letterhead",
    meta: "A4 · 210 × 297 mm",
  },
  {
    file: "02-business-cards.html",
    title: "Business Cards",
    description:
      "Front and back cards with the Layrus wordmark, contact details and a QR code back.",
    category: "Business card",
    meta: "85 × 55 mm · front & back",
  },
  {
    file: "03-flyer.html",
    title: "Flyer",
    description:
      "Service flyer with the curved photo frame, service list, QR code and contact strip.",
    category: "Print",
    meta: "1080 × 1190",
  },
  {
    file: "04-new-month-banner.html",
    title: "New Month Banner",
    description:
      "New Month banner with a real calendar and editable month, heading and body copy.",
    category: "Social banner",
    meta: "1080 × 525",
  },
  {
    file: "05-congratulations-banner.html",
    title: "Congratulations Banner",
    description:
      "Birthday and achievement banner with editable recipient, event, message and background image.",
    category: "Social banner",
    meta: "1080 × 630",
  },
  {
    file: "06-events-banner.html",
    title: "Upcoming Event Banner",
    description:
      "Event banner with editable event name, theme, date, time, venue and image.",
    category: "Social banner",
    meta: "1080 × 538",
  },
  {
    file: "07-service-promotion-banner.html",
    title: "Service Promotion Banner",
    description:
      "Service promotion with editable headline, service list, CTA and workspace photograph.",
    category: "Social banner",
    meta: "1200 × 677",
  },
  {
    file: "08-special-offers-banner.html",
    title: "Special Offers Banner",
    description:
      "Special offers banner with editable heading, offer pill, CTA and gift-tag label.",
    category: "Social banner",
    meta: "1200 × 756",
  },
  {
    file: "09-occasions-banner.html",
    title: "Occasions Banner",
    description:
      "Worldwide occasions template with 74 events, dark and light themes, 17 motifs and image medallions.",
    category: "Social banner",
    meta: "1080 × 750 · auto height",
  },
];

export function findStudioAsset(file: string): StudioAsset | undefined {
  return STUDIO_ASSETS.find((asset) => asset.file === file);
}
