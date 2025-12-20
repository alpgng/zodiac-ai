// lib/zodiac.ts

export type ZodiacSign =
  | "Koç"
  | "Boğa"
  | "İkizler"
  | "Yengeç"
  | "Aslan"
  | "Başak"
  | "Terazi"
  | "Akrep"
  | "Yay"
  | "Oğlak"
  | "Kova"
  | "Balık";

export type ZodiacInfo = {
  name: ZodiacSign;
  start: string; // "MM-DD"
  end: string;   // "MM-DD"
};

const ZODIAC_LIST: ZodiacInfo[] = [
  { name: "Koç",    start: "03-21", end: "04-19" },
  { name: "Boğa",   start: "04-20", end: "05-20" },
  { name: "İkizler",start: "05-21", end: "06-21" },
  { name: "Yengeç", start: "06-22", end: "07-22" },
  { name: "Aslan",  start: "07-23", end: "08-22" },
  { name: "Başak",  start: "08-23", end: "09-22" },
  { name: "Terazi", start: "09-23", end: "10-23" },
  { name: "Akrep",  start: "10-24", end: "11-22" },
  { name: "Yay",    start: "11-23", end: "12-21" },
  { name: "Oğlak",  start: "12-22", end: "01-20" },
  { name: "Kova",   start: "01-21", end: "02-18" },
  { name: "Balık",  start: "02-19", end: "03-20" },
];

export function getZodiacFromDate(dateStr: string): ZodiacInfo | null {
  // dateStr formatı: "YYYY-MM-DD"
  if (!dateStr) return null;
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return null;

  const md = `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  for (const z of ZODIAC_LIST) {
    // Oğlak gibi yıl atlayan burçlar için özel durum
    if (z.start > z.end) {
      if (md >= z.start || md <= z.end) return z;
    } else {
      if (md >= z.start && md <= z.end) return z;
    }
  }
  return null;
}
