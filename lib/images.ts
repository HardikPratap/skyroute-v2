// Curated stock imagery (Unsplash, free for commercial use). Used as CSS
// background-images with a gradient fallback, so a failed/blocked URL silently
// degrades to the gradient — never a broken image. Swap these for owned/licensed
// photos (or local /public files) before a real launch.

const U = (id: string, w = 800, h = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&q=70&auto=format&fit=crop`;

/** Premium-cabin photos for the search cabin showcase. */
export const CABIN_IMAGES = [
  U("1436491865332-7a61a109cc05", 1000, 640),
  U("1540339832862-474599807836", 1000, 640),
  U("1556388158-158ea5ccacbd", 1000, 640),
  U("1542296332-2e4473faf563", 1000, 640),
];

/** Hero poster (shown before/behind the video). */
export const HERO_POSTER = U("1583416750470-965b2707b355", 1600, 900);

/** Destination skylines keyed by IATA / metro code. Missing -> gradient. */
export const DESTINATION_IMAGES: Record<string, string> = {
  MIA: U("1506966953602-c20cc11f75e3"),
  DFW: U("1545194445-dddb8f4487c6"),
  ATL: U("1575917649705-5b59aaa12e6b"),
  KOA: U("1542259009477-d625272157b7"),
  ILG: U("1477959858617-67f85cf4f1df"),
  LHR: U("1513635269975-59663e0ac1ad"),
  CDG: U("1502602898657-3e91760cbb34"),
  NRT: U("1540959733332-eab4deabeeaf"),
  HND: U("1540959733332-eab4deabeeaf"),
  DXB: U("1512453979798-5ea266f8880c"),
  ORD: U("1494522855154-9297ac14b55f"),
  CHI: U("1494522855154-9297ac14b55f"),
  JFK: U("1496442226666-8d4d0e62e6e9"),
  EWR: U("1496442226666-8d4d0e62e6e9"),
  LGA: U("1496442226666-8d4d0e62e6e9"),
  NYC: U("1496442226666-8d4d0e62e6e9"),
  FRA: U("1467269204594-9661b134dd2b"),
  SIN: U("1525625293386-3f8f99389edd"),
  HKG: U("1536599018102-9f803c140fc1"),
  YYZ: U("1517090504586-fde19ea6066f"),
  YTO: U("1517090504586-fde19ea6066f"),
  SYD: U("1506973035872-a4ec16b8e8d9"),
  FCO: U("1552832230-c0197dd311b5"),
  ROM: U("1552832230-c0197dd311b5"),
};

export function destinationImage(code: string): string | undefined {
  return DESTINATION_IMAGES[code.toUpperCase()];
}
