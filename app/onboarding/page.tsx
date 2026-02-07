"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FreeReadingResponse } from "@/lib/openai";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCiJnPRmxTZ428EiYzd49BnZBslkUSLFuVzLYeFsgMLpdpq58iDQGkLLNmOM7afwpWbOr0l5ARUoX2tdRZrDJMY_2G6N54AcKlOCVcdd-QRC4yPDFwNpZzbshcoCO3PD01L2SYV1uRKtRdg-jmtLyEzeLMMCGL0wq76vymjnV82HE98P76fVT-laW8rJYzwx6vG1C0dhMX9XfdF-YIHo028X5Bk6w4aoHgNLmM9MLxFSJW0nyCf76AUf9V0ms_YBxkm_80Y1NbOblM";

export default function OnboardingPage() {
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [birthLocation, setBirthLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<FreeReadingResponse | null>(null);
  const resultSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!result || !resultSectionRef.current) {
      return;
    }

    resultSectionRef.current.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [result]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!birthDate) {
      setError("Lütfen doğum tarihini gir.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/free/first-reading", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          birthDate,
          birthTime,
          birthLocation,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        console.error("free-reading error:", data);
        setError("Yorum alınırken bir hata oluştu. Lütfen tekrar dene.");
        return;
      }

      const data = (await res.json()) as FreeReadingResponse;
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Sunucuya ulaşılamadı. İnternet bağlantını kontrol et.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-white min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col">
        {/* TopNavBar */}
        <header className="sticky top-0 z-10 border-b border-solid border-white/10 bg-background-dark/80 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div className="flex items-center gap-4 text-white">
              <div className="size-6 text-primary">
                <svg
                  fill="none"
                  viewBox="0 0 48 48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold leading-tight p-2 tracking-[-0.015em]">
                Yıldız Rehberi
              </h2>
            </div>
           
          </div>
        </header>

        <main className="flex-grow">
          {/* Hero Section */}
          <section className="py-16 sm:py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
                {/* Left: Form */}
                <div className="flex flex-col justify-center">
                  <div className="flex flex-col gap-4 text-left">
                    <h1 className="text-4xl font-black leading-tight tracking-tighter text-white sm:text-5xl lg:text-6xl">
                      Kişisel Burç Yorumunuzu Ücretsiz Keşfedin
                    </h1>
                    <p className="text-lg font-normal leading-normal text-white/70">
                      Doğum bilgilerinizi girerek anında basit ve ücretsiz bir
                      burç yorumu alın. Astroloji dünyasına ilk adımı atın ve
                      yıldızların sizin için ne söylediğini öğrenin.
                    </p>
                  </div>

                  <form
                    className="mt-8 flex flex-col gap-4"
                    onSubmit={handleSubmit}
                  >
                    <div className="flex flex-wrap items-end gap-4">
                      <label className="flex flex-col min-w-40 flex-1">
                        <p className="pb-2 text-base font-medium leading-normal text-white">
                          Doğum Tarihi
                        </p>
                        <input
                          className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-white/20 bg-white/5 p-[15px] text-base font-normal leading-normal text-white placeholder:text-white/40 focus:border-primary focus:outline-0 focus:ring-0"
                          type="date"
                          min="1900-01-01"
                          max="2026-12-31"
                          value={birthDate}
                          onChange={(e) => setBirthDate(e.target.value)}
                        />
                      </label>
                      
                      </div>
                    

                    {error && (
                      <p className="text-sm text-red-400 mt-1">{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="mt-4 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-5 bg-primary text-base font-bold leading-normal tracking-[0.015em] text-white hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <span className="truncate">
                        {loading
                          ? "Yorum hazırlanıyor..."
                          : "Ücretsiz Yorumumu Gör"}
                      </span>
                    </button>

                    <p className="pt-3 text-center text-sm font-normal leading-normal text-white/50">
                      Bilgileriniz güvende ve sadece yorum oluşturmak için
                      kullanılacaktır.
                    </p>
                  </form>
                </div>

                {/* Right: Image */}
                <div className="flex items-center justify-center">
                  <div
                    className="w-full h-auto aspect-square bg-center bg-no-repeat bg-cover rounded-xl"
                    style={{ backgroundImage: `url("${HERO_IMAGE}")` }}
                    aria-label="Abstract image of constellations and astrological symbols in a glowing purple and blue nebula."
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Eğer sonuç geldiyse gösterelim */}
          {result && (
            <section ref={resultSectionRef} className="pb-10">
              <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-xl border border-white/20 bg-white/5 p-6 space-y-4">
                  <h2 className="text-2xl font-bold">
                    {result.title || "Kişisel Burç Yorumun"}
                  </h2>
                  <p className="text-white/80 text-sm">{result.summary}</p>

                  <div className="grid gap-4 md:grid-cols-2 text-sm">
                    <div className="space-y-1">
                      <p className="font-semibold text-white/70">
                        Kişilik Analizi
                      </p>
                      <p className="text-white/80">{result.personality}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold text-white/70">
                        Aşk & İlişkiler
                      </p>
                      <p className="text-white/80">{result.love}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold text-white/70">
                        Kariyer & Para
                      </p>
                      <p className="text-white/80">{result.career}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold text-white/70">
                        Güçlü Yönlerin
                      </p>
                      <ul className="list-disc list-inside text-white/80">
                        {result.strengths?.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold text-white/70">Zorluklar</p>
                      <ul className="list-disc list-inside text-white/80">
                        {result.challenges?.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold text-white/70">
                        Bugün için tavsiye
                      </p>
                      <p className="text-white/80">{result.advice}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Feature Section */}
          <section className="py-16 sm:py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-10">
                <div className="flex flex-col items-center gap-4 text-center">
                  <h2 className="text-3xl font-bold leading-tight tracking-tighter text-white sm:text-4xl">
                    Neler Keşfedeceksiniz?
                  </h2>
                  <p className="max-w-3xl text-lg font-normal leading-normal text-white/70">
                    Ücretsiz yorumunuzla kişilik özellikleriniz, güçlü
                    yönleriniz ve potansiyeliniz hakkında temel bilgiler edinin.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="flex flex-1 flex-col gap-4 rounded-xl border border-white/20 bg-white/5 p-6">
                    <div className="text-primary">
                      <span className="material-symbols-outlined text-4xl">
                        person
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-xl font-bold leading-tight text-white">
                        Kişilik Analizi
                      </h3>
                      <p className="text-base font-normal leading-normal text-white/60">
                        Yükselen burcunuzun ve gezegen konumlarınızın
                        karakteriniz üzerindeki etkilerini öğrenin.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-4 rounded-xl border border-white/20 bg-white/5 p-6">
                    <div className="text-primary">
                      <span className="material-symbols-outlined text-4xl">
                        trending_up
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-xl font-bold leading-tight text-white">
                        Gelecek Öngörüleri
                      </h3>
                      <p className="text-base font-normal leading-normal text-white/60">
                        Hayatınızdaki önemli dönemler ve fırsatlar hakkında
                        ipuçları edinin.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-4 rounded-xl border border-white/20 bg-white/5 p-6">
                    <div className="text-primary">
                      <span className="material-symbols-outlined text-4xl">
                        spark
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-xl font-bold leading-tight text-white">
                        Güçlü Yönleriniz
                      </h3>
                      <p className="text-base font-normal leading-normal text-white/60">
                        Doğal yeteneklerinizi ve bunları nasıl en iyi şekilde
                        kullanabileceğinizi keşfedin.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Premium CTA Section */}
          <section className="py-16 sm:py-24 lg:py-32">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col items-center gap-6 rounded-xl bg-gradient-to-br from-primary/30 to-background-dark p-8 text-center md:p-12">
                <h2 className="text-3xl font-bold leading-tight tracking-tighter text-white sm:text-4xl">
                  Tüm Potansiyelinizi Ortaya Çıkarın
                </h2>
                <p className="text-lg leading-relaxed text-white/70">
                  Premium üyelik ile detaylı ilişki analizi, aylık kariyer
                  raporları, kişiye özel bildirimler ve çok daha fazlasına
                  erişin. Kendinizi daha iyi tanımanıza yardımcı olacak içgörüler edinin..
                </p>
                
                <Link
                  href="/services"
                  className="mt-4 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-base font-bold leading-normal tracking-[0.015em] text-white hover:bg-primary/90 transition-colors"
                >
                  <span className="truncate"> Kişisel yorum için incele</span>
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
