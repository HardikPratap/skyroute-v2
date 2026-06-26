// Curated airport list for the autocomplete (local filter — no API). US-focused
// origins + popular premium-cabin destinations. Extend as needed.

export type Airport = { code: string; city: string; name: string };

export const AIRPORTS: Airport[] = [
  // US
  { code: "JFK", city: "New York", name: "John F. Kennedy Intl" },
  { code: "EWR", city: "New York", name: "Newark Liberty Intl" },
  { code: "LGA", city: "New York", name: "LaGuardia" },
  { code: "LAX", city: "Los Angeles", name: "Los Angeles Intl" },
  { code: "SFO", city: "San Francisco", name: "San Francisco Intl" },
  { code: "ORD", city: "Chicago", name: "O'Hare Intl" },
  { code: "MIA", city: "Miami", name: "Miami Intl" },
  { code: "BOS", city: "Boston", name: "Logan Intl" },
  { code: "SEA", city: "Seattle", name: "Seattle-Tacoma Intl" },
  { code: "IAD", city: "Washington", name: "Dulles Intl" },
  { code: "DCA", city: "Washington", name: "Reagan National" },
  { code: "ATL", city: "Atlanta", name: "Hartsfield-Jackson" },
  { code: "DFW", city: "Dallas", name: "Dallas/Fort Worth Intl" },
  { code: "IAH", city: "Houston", name: "George Bush Intercontinental" },
  { code: "DEN", city: "Denver", name: "Denver Intl" },
  { code: "LAS", city: "Las Vegas", name: "Harry Reid Intl" },
  { code: "PHX", city: "Phoenix", name: "Sky Harbor Intl" },
  { code: "SAN", city: "San Diego", name: "San Diego Intl" },
  { code: "PHL", city: "Philadelphia", name: "Philadelphia Intl" },
  { code: "MCO", city: "Orlando", name: "Orlando Intl" },
  { code: "ANC", city: "Anchorage", name: "Ted Stevens Intl" },
  { code: "MCI", city: "Kansas City", name: "Kansas City Intl" },
  { code: "ILG", city: "Wilmington", name: "Wilmington Airport (Delaware)" },
  { code: "KOA", city: "Kona", name: "Ellison Onizuka Kona Intl" },
  // International

  { code: "LHR", city: "London", name: "Heathrow" },
  { code: "CDG", city: "Paris", name: "Charles de Gaulle" },
  { code: "FCO", city: "Rome", name: "Fiumicino" },
  { code: "FRA", city: "Frankfurt", name: "Frankfurt Intl" },
  { code: "AMS", city: "Amsterdam", name: "Schiphol" },
  { code: "MAD", city: "Madrid", name: "Barajas" },
  { code: "BCN", city: "Barcelona", name: "El Prat" },
  { code: "ZRH", city: "Zurich", name: "Zurich Intl" },
  { code: "DXB", city: "Dubai", name: "Dubai Intl" },
  { code: "DOH", city: "Doha", name: "Hamad Intl" },
  { code: "IST", city: "Istanbul", name: "Istanbul Airport" },
  { code: "SIN", city: "Singapore", name: "Changi" },
  { code: "HKG", city: "Hong Kong", name: "Hong Kong Intl" },
  { code: "NRT", city: "Tokyo", name: "Narita Intl" },
  { code: "HND", city: "Tokyo", name: "Haneda" },
  { code: "ICN", city: "Seoul", name: "Incheon Intl" },
  { code: "SYD", city: "Sydney", name: "Kingsford Smith" },
  { code: "DEL", city: "Delhi", name: "Indira Gandhi Intl" },
  { code: "BOM", city: "Mumbai", name: "Chhatrapati Shivaji" },
  { code: "GRU", city: "Sao Paulo", name: "Guarulhos Intl" },
  { code: "MEX", city: "Mexico City", name: "Benito Juarez Intl" },
  { code: "YYZ", city: "Toronto", name: "Pearson Intl" },
  { code: "YVR", city: "Vancouver", name: "Vancouver Intl" },
  // Metro areas — resolve in the UI; /api/fare maps them to a primary airport
  // for live SerpApi pricing (e.g. CHI -> ORD).
  { code: "CHI", city: "Chicago", name: "All airports" },
  { code: "NYC", city: "New York", name: "All airports" },
  { code: "WAS", city: "Washington", name: "All airports" },
  { code: "LON", city: "London", name: "All airports" },
  { code: "PAR", city: "Paris", name: "All airports" },
  { code: "MIL", city: "Milan", name: "All airports" },
  { code: "ROM", city: "Rome", name: "All airports" },
  { code: "TYO", city: "Tokyo", name: "All airports" },
  { code: "SAO", city: "Sao Paulo", name: "All airports" },
  { code: "YTO", city: "Toronto", name: "All airports" },
];

export function searchAirports(query: string, limit = 6): Airport[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const scored: { a: Airport; score: number }[] = [];
  for (const a of AIRPORTS) {
    const code = a.code.toLowerCase();
    const city = a.city.toLowerCase();
    const name = a.name.toLowerCase();
    let score = -1;
    if (code === q) score = 0;
    else if (code.startsWith(q)) score = 1;
    else if (city.startsWith(q)) score = 2;
    else if (city.includes(q)) score = 3;
    else if (name.includes(q)) score = 4;
    if (score >= 0) scored.push({ a, score });
  }
  scored.sort((x, y) => x.score - y.score);
  return scored.slice(0, limit).map((s) => s.a);
}

export function findAirport(code: string): Airport | undefined {
  return AIRPORTS.find((a) => a.code === code.toUpperCase());
}
