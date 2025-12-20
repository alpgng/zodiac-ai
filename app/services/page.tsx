// src/app/services/page.tsx
import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <div className="flex h-full grow flex-col">
          {/* TopNavBar */}
          <header className="sticky top-0 z-50 flex items-center justify-center border-b border-white/10 bg-background-dark/80 px-4 py-3 backdrop-blur-lg">
            <div className="flex w-full max-w-6xl items-center justify-between">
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
                <h2 className="text-white text-lg p-2 font-bold leading-tight tracking-[-0.015em]">
                  Yıldız Rehberi
                </h2>
              </div>

              <button className="md:hidden text-white">
                <span className="material-symbols-outlined">menu</span>
              </button>
            </div>
          </header>

          <main className="flex flex-1 justify-center py-5 sm:py-10">
            <div className="flex w-full max-w-6xl flex-col px-4">
              {/* Hero Section */}
              <div className="w-full @container">
                <div className="@[480px]:p-4">
                  <div
                    className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-4 text-center"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(25, 16, 34, 0.6) 0%, rgba(25, 16, 34, 0.9) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDdU1EAQus_-brYuy900fmHS7UDPkP16MccaK6dUNFHvnmKKbz6bZnCd03IH0Wg8SLjqrBOzfqXjIRr7U3HyBvN6WYH5n_QhFS9_UNXL0l3GxqtuJ4t3kqbBOv4qc7-C2JQAc0xwGIMTk__L93VqzjA2nh0VDYMJGsd8L0049Vl4O-t1mrUvAH_vRf5jQ51VieIK82BKG1SmuSB5YwbyeY0nD6Wki-OfFOSrC82h05V29q6Y4jCGzEfSQUcwKLqD59Uwha08GrXqA0")',
                    }}
                    aria-label="Stylized image of a cosmic nebula with shimmering stars"
                  >
                    <div className="flex flex-col gap-2">
                      <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
                        Yıldızların Sırlarını Çözün
                      </h1>
                      <h2 className="text-white/80 text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal max-w-2xl mx-auto">
                        Kozmik planınızı keşfetmek ve hayat yolculuğunuzda
                        göksel rehberlikle ilerlemek için burç yorumlama
                        hizmetlerimizi keşfedin.
                      </h2>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section Header */}
              <div className="mt-12 mb-4">
                <h2 className="text-white text-[22px] sm:text-3xl font-bold leading-tight tracking-[-0.015em] px-4 text-center">
                  Hizmetlerimiz
                </h2>
                <p className="text-white/60 text-center mt-2 px-4">
                  Size özel hazırladığımız astrolojik analizlerle
                  potansiyelinizi ortaya çıkarın.
                </p>
              </div>

              {/* Service Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
                {/* 1 – İlişki Uyumu */}
                <div className="flex flex-col gap-4 p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/50 transition-all duration-300 group">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <span className="material-symbols-outlined text-3xl">
                      favorite
                    </span>
                  </div>
                  <div>
                    <p className="text-white text-lg font-bold leading-normal">
                      İlişki Uyumu
                    </p>
                    <p className="text-white/60 text-sm font-normal leading-normal mt-1">
                      Siz ve partneriniz arasındaki sinerjik enerjileri ve
                      potansiyel zorlukları keşfedin.
                    </p>
                  </div>
                  <Link
                    href="/coming-soon"
                    className="mt-auto text-primary text-sm font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Daha Fazla Bilgi
                    <span className="material-symbols-outlined">
                      arrow_forward
                    </span>
                  </Link>
                </div>

                {/* 2 – Kariyer & Para */}
                <div className="flex flex-col gap-4 p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/50 transition-all duration-300 group">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <span className="material-symbols-outlined text-3xl">
                      work
                    </span>
                  </div>
                  <div>
                    <p className="text-white text-lg font-bold leading-normal">
                      Kariyer &amp; Para Okuması
                    </p>
                    <p className="text-white/60 text-sm font-normal leading-normal mt-1">
                      Profesyonel yolunuzu ve finansal kararlarınızı yıldızların
                      rehberliğiyle hizalayın.
                    </p>
                  </div>
                  <Link
                    href="/coming-soon"
                    className="mt-auto text-primary text-sm font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Daha Fazla Bilgi
                    <span className="material-symbols-outlined">
                      arrow_forward
                    </span>
                  </Link>
                </div>

                {/* 3 – Ev & Aile */}
                <div className="flex flex-col gap-4 p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/50 transition-all duration-300 group">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <span className="material-symbols-outlined text-3xl">
                      home
                    </span>
                  </div>
                  <div>
                    <p className="text-white text-lg font-bold leading-normal">
                      Ev &amp; Aile Okuması
                    </p>
                    <p className="text-white/60 text-sm font-normal leading-normal mt-1">
                      Ev hayatınızı ve aile dinamiklerinizi şekillendiren kozmik
                      etkileri anlayın.
                    </p>
                  </div>
                  <Link
                    href="/coming-soon"
                    className="mt-auto text-primary text-sm font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Daha Fazla Bilgi
                    <span className="material-symbols-outlined">
                      arrow_forward
                    </span>
                  </Link>
                </div>

                {/* 4 – Aşk Falı */}
                <div className="flex flex-col gap-4 p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/50 transition-all duration-300 group">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <span className="material-symbols-outlined text-3xl">
                      local_fire_department
                    </span>
                  </div>
                  <div>
                    <p className="text-white text-lg font-bold leading-normal">
                      Aşk Falı
                    </p>
                    <p className="text-white/60 text-sm font-normal leading-normal mt-1">
                      Evrenin sizin için hazırladığı romantik olasılıkları ve
                      fırsatları ortaya çıkarın.
                    </p>
                  </div>
                  <Link
                    href="/coming-soon"
                    className="mt-auto text-primary text-sm font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Daha Fazla Bilgi
                    <span className="material-symbols-outlined">
                      arrow_forward
                    </span>
                  </Link>
                </div>

                {/* 5 – Doğum Haritası */}
                <div className="flex flex-col gap-4 p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/50 transition-all duration-300 group">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <span className="material-symbols-outlined text-3xl">
                      flare
                    </span>
                  </div>
                  <div>
                    <p className="text-white text-lg font-bold leading-normal">
                      Kişisel Doğum Haritası Analizi
                    </p>
                    <p className="text-white/60 text-sm font-normal leading-normal mt-1">
                      Doğum anınızdaki benzersiz astrolojik yapınızın ayrıntılı
                      bir yorumunu alın.
                    </p>
                  </div>
                  <Link
                    href="/coming-soon"
                    className="mt-auto text-primary text-sm font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Daha Fazla Bilgi
                    <span className="material-symbols-outlined">
                      arrow_forward
                    </span>
                  </Link>
                </div>

                {/* 6 – Yıllık Tahmin */}
                <div className="flex flex-col gap-4 p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/50 transition-all duration-300 group">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <span className="material-symbols-outlined text-3xl">
                      calendar_month
                    </span>
                  </div>
                  <div>
                    <p className="text-white text-lg font-bold leading-normal">
                      Yıllık Tahmin
                    </p>
                    <p className="text-white/60 text-sm font-normal leading-normal mt-1">
                      Önümüzdeki yıl sizi bekleyen fırsatları ve zorlukları
                      öğrenerek hazırlıklı olun.
                    </p>
                  </div>
                  <Link
                    href="/coming-soon"
                    className="mt-auto text-primary text-sm font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Daha Fazla Bilgi
                    <span className="material-symbols-outlined">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>

              {/* CTA Section */}
              <div className="w-full @container mt-12">
                <div className="flex flex-col justify-end gap-6 px-4 py-10 @[480px]:gap-8 @[480px]:px-10 @[480px]:py-20 text-center">
                  <div className="flex flex-col gap-2 items-center">
                    <h2 className="text-white tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-2xl">
                      Kozmik Yolculuğunuza Başlamaya Hazır Mısınız?
                    </h2>
                    <p className="text-white/80 text-base font-normal leading-normal max-w-2xl">
                      İlk kişiselleştirilmiş okumanızı almak ve evrenin
                      bilgeliğinin kilidini açmak için şimdi kaydolun.
                    </p>
                  </div>
              
                  
                  <div className="flex justify-center">
                    <Link
                    href="/coming-soon"
                    className="flex min-w-[84px] w-full max-w-xs cursor-pointer items-center justify-center overflow-hidden hover:bg-primary/50 transition-colors rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em]">
                      <span className="truncate">
                        Kişiselleştirilmiş Yorumunu Keşfet
                      </span>
                    
                    
                  </Link>
                    
                    
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
