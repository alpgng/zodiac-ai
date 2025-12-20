// src/app/coming-soon/page.tsx

export default function ComingSoonPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden group/design-root">
        <div className="layout-container flex h-full grow flex-col">
          <main className="flex flex-1 justify-center py-5 sm:px-4 md:px-10 lg:px-40">
            <div className="layout-content-container flex flex-col w-full max-w-[960px] flex-1">
                
              {/* Hero Section */}
              <section className="@container">
                <div className="@[480px]:p-4">
                  <div
                    className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-lg items-center justify-center p-4"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(25, 16, 34, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBmz0hzdk4fT8WNdAYdTxq9acRUwTp2XgYAB62riyqhRSedK5zrlhOxRcpU8aA7-hDmzIBxRLH6fNxKwfGljgsrgO0rxVWKsv4Umd4erpfuFYTJ-nIjawURTEvazlUwAZOY0IPcGsn8RiJTzU_6L0Apiz2YwNpKo22iJIJzBb1vCS18vt5fGq2wWU-mUWoXLJF9k8j4I-4w2MzD8ao1shmOyy-te5M109-c5P30arzln608JbwZ2FH6z7l2fnD_dJovi-n72mS0X08")',
                    }}
                    aria-label="A mystical background with stars and nebulae in deep space."
                  >
                    <div className="flex flex-col gap-4 text-center">
                      <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
                        Yeni Bir Ufuk Açılıyor
                      </h1>
                      <h2 className="text-gray-300 text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal max-w-xl">
                        Uygulamamızın tam sürümü çok yakında sizlerle olacak.
                        Gösterdiğiniz ilgi için teşekkür ederiz!
                      </h2>
                    </div>
                  </div>
                </div>
              </section>

              {/* Features Section */}
              <section>
                <div className="flex flex-col gap-10 px-4 py-10 @container">
                  <div className="flex flex-col gap-4 text-center items-center">
                    <h2 className="text-gray-900 dark:text-white tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">
                      Sizi Neler Bekliyor
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 text-base font-normal leading-normal max-w-[720px]">
                      Yakında gelecek olan bu özelliklerle astroloji
                      deneyiminizi bir üst seviyeye taşıyın.
                    </p>
                  </div>

                  <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 p-0">
                    {/* Card 1 */}
                    <div className="flex flex-1 gap-3 rounded-lg border border-gray-200 dark:border-primary/20 bg-background-light dark:bg-background-dark p-4 flex-col hover:border-primary/50 dark:hover:border-primary/50 transition-colors">
                      <div className="text-primary">
                        <span className="material-symbols-outlined">spark</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-gray-900 dark:text-white text-base font-bold leading-tight">
                          Kişiselleştirilmiş Yorumlar
                        </h3>
                        <p className="text-gray-500 dark:text-violet-300 text-sm font-normal leading-normal">
                          Doğum haritanıza özel olarak hazırlanan yorumlarla
                          kendinizi daha iyi tanıyın.
                        </p>
                      </div>
                    </div>

                    {/* Card 2 */}
                    <div className="flex flex-1 gap-3 rounded-lg border border-gray-200 dark:border-primary/20 bg-background-light dark:bg-background-dark p-4 flex-col hover:border-primary/50 dark:hover:border-primary/50 transition-colors">
                      <div className="text-primary">
                        <span className="material-symbols-outlined">
                          wb_sunny
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-gray-900 dark:text-white text-base font-bold leading-tight">
                          Günlük İçgörüler
                        </h3>
                        <p className="text-gray-500 dark:text-violet-300 text-sm font-normal leading-normal">
                          Her güne özel astrolojik ipuçları ve öngörülerle
                          gününüzü planlayın.
                        </p>
                      </div>
                    </div>

                    {/* Card 3 */}
                    <div className="flex flex-1 gap-3 rounded-lg border border-gray-200 dark:border-primary/20 bg-background-light dark:bg-background-dark p-4 flex-col hover:border-primary/50 dark:hover:border-primary/50 transition-colors">
                      <div className="text-primary">
                        <span className="material-symbols-outlined">
                          pie_chart
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-gray-900 dark:text-white text-base font-bold leading-tight">
                          Detaylı Analizler
                        </h3>
                        <p className="text-gray-500 dark:text-violet-300 text-sm font-normal leading-normal">
                          Gezegenlerin konumlarına göre derinlemesine
                          analizlerle geleceğinize ışık tutun.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Footer */}
              <footer className="flex flex-col gap-6 px-5 py-10 text-center @container border-t border-gray-200 dark:border-primary/20 mt-10">
                
                <p className="text-gray-500 dark:text-violet-300 text-base font-normal leading-normal">
                  © 2025 Burç Yorumları. Tüm hakları saklıdır.
                </p>
              </footer>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
