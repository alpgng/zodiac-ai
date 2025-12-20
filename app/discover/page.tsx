// app/discover/page.tsx
"use client";

import { useState } from "react";
import { getZodiacFromDate, type ZodiacInfo } from "@/lib/zodiac";

export default function DiscoverPage() {
  const [birthDate, setBirthDate] = useState("");
  const [zodiac, setZodiac] = useState<ZodiacInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDiscover = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!birthDate) {
      setError("Lütfen doğum tarihini seç.");
      setZodiac(null);
      return;
    }

    const z = getZodiacFromDate(birthDate);
    if (!z) {
      setError("Geçerli bir tarih gir.");
      setZodiac(null);
      return;
    }

    setZodiac(z);
  };

  // Burcun tarih aralığını göstermemiz için yardımcı:
  const rangeText = (z: ZodiacInfo | null) => {
    if (!z) return "";
    const ranges: Record<string, string> = {
      Koç: "21 Mart - 19 Nisan",
      Boğa: "20 Nisan - 20 Mayıs",
      İkizler: "21 Mayıs - 21 Haziran",
      Yengeç: "22 Haziran - 22 Temmuz",
      Aslan: "23 Temmuz - 22 Ağustos",
      Başak: "23 Ağustos - 22 Eylül",
      Terazi: "23 Eylül - 23 Ekim",
      Akrep: "24 Ekim - 22 Kasım",
      Yay: "23 Kasım - 21 Aralık",
      Oğlak: "22 Aralık - 20 Ocak",
      Kova: "21 Ocak - 18 Şubat",
      Balık: "19 Şubat - 20 Mart",
    };
    return ranges[z.name] ?? "";
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <div className="flex h-full grow flex-col">
          <div className="flex flex-1 justify-center py-5 px-4 sm:px-10 md:px-20 lg:px-40">
            <div className="flex flex-col max-w-[960px] flex-1">
              {/* HEADER */}
              <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 px-4 sm:px-10 py-3">
                <div className="flex items-center gap-4 text-white">
                  <div className="size-5 text-primary">
                    <svg
                      fill="none"
                      viewBox="0 0 48 48"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        clipRule="evenodd"
                        d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z"
                        fill="currentColor"
                        fillRule="evenodd"
                      />
                    </svg>
                  </div>
                  <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">
                    Burç Yorumları
                  </h2>
                </div>
              </header>

              {/* MAIN */}
              <main className="flex flex-col items-center flex-1 py-10 px-4">
                <h1 className="text-white tracking-tight text-3xl md:text-4xl font-bold leading-tight text-center pb-3 pt-6">
                  Burcunu Keşfet
                </h1>
                <p className="text-white/80 text-base font-normal leading-normal pb-8 pt-1 text-center max-w-md">
                  Doğum tarihini girerek burcunu anında öğren ve günlük,
                  haftalık, aylık yorumlarını oku.
                </p>

                {/* FORM */}
                <form
                  onSubmit={handleDiscover}
                  className="flex flex-col sm:flex-row items-end gap-4 px-4 py-3 w-full max-w-lg justify-center"
                >
                  <label className="flex flex-col w-full sm:min-w-40 sm:flex-1">
                    <p className="text-white text-base font-medium leading-normal pb-2">
                      Doğum Tarihin
                    </p>
                    <div className="flex w-full items-stretch rounded-lg">
                      <input
                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 ring-1 ring-inset ring-white/20 bg-white/5 focus:ring-primary h-14 placeholder:text-white/40 p-[15px] rounded-r-none border-r-0 text-base font-normal leading-normal"
                        type="date"
                        min="1900-01-01"
                        max="2026-12-31"
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                      />
                    </div>
                  </label>
                  <button
                    type="submit"
                    className="w-full sm:w-auto h-14 px-8 py-2 bg-primary text-white font-bold rounded-lg text-base leading-normal whitespace-nowrap hover:bg-primary/90 transition-colors duration-200"
                  >
                    Keşfet
                  </button>
                </form>

                {error && (
                  <p className="text-red-400 text-sm mt-2">{error}</p>
                )}

                <p className="text-white/60 text-sm font-normal leading-normal pb-10 pt-3 text-center underline cursor-pointer hover:text-white/80">
                  Veya listeden kendin seç
                </p>

                {/* SONUÇ KARTI */}
                <div className="w-full max-w-lg p-6 sm:p-8 bg-white/5 border border-white/10 rounded-xl">
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="flex-shrink-0 size-24 flex items-center justify-center bg-primary/20 border border-primary/50 rounded-full">
                      <span className="material-symbols-outlined text-primary text-6xl">
                        auto_awesome
                      </span>
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <p className="text-primary text-sm font-bold uppercase tracking-wider">
                        HARİKA! BURCUN...
                      </p>
                      <h3 className="text-white text-3xl font-bold mt-1">
                        {zodiac ? zodiac.name : "—"}
                      </h3>
                      <p className="text-white/60 text-base mt-2">
                        {zodiac ? rangeText(zodiac) : "Tarihini seç ve öğren."}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="mt-8 w-full h-14 px-8 py-2 bg-primary text-white font-bold rounded-lg text-base leading-normal whitespace-nowrap hover:bg-primary/90 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background-dark"
                    onClick={() => {
                      // Burada ileride burcun yorumları sayfasına yönlendirebiliriz:
                      // örn: router.push(`/horoscope/${zodiac?.name.toLowerCase()}`)
                    }}
                    disabled={!zodiac}
                  >
                    Yorumlarıma Git
                  </button>
                </div>
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
