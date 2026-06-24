import Reveal from "./Reveal";

const SERVICES = [
  {
    n: "01",
    title: "Jeoloji Etüdü",
    desc: "Zemin analizi ve jeolojik araştırma. Yapınızın güvenliği toprağın bilinmesiyle başlar; saha araştırması ve laboratuvar analizleriyle zemin profilinizi eksiksiz çıkarıyoruz.",
    icon: (
      <>
        <path d="M3 7c3-2 6-2 9 0s6 2 9 0" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 12c3-2 6-2 9 0s6 2 9 0" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 17c3-2 6-2 9 0s6 2 9 0" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    n: "02",
    title: "Zemin İncelemesi",
    desc: "Sondaj, presiyometre ve SPT deneyleriyle zeminin taşıma kapasitesini ve oturma miktarını bilimsel verilerle belirliyoruz.",
    icon: (
      <>
        <rect x="9" y="2" width="6" height="13" rx="1" strokeLinejoin="round" />
        <path d="M9 7h6M9 11h6" strokeLinecap="round" />
        <path d="M10 15l2 6 2-6" strokeLinejoin="round" />
      </>
    ),
  },
  {
    n: "03",
    title: "İnşaat",
    desc: "Temel etüdünden anahtar teslime — jeoloji bilgisiyle desteklenen güvenli yapılar inşa ediyoruz. Tasarımdan teslime tüm süreci yönetiyoruz.",
    icon: (
      <>
        <path d="M3 21h18" strokeLinecap="round" />
        <path d="M5 21V6l7-3 7 3v15" strokeLinejoin="round" />
        <path d="M9 21v-5h6v5" />
      </>
    ),
  },
];

export default function Services() {
  return (
    <section id="hizmetlerimiz" className="relative bg-sky py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-copper">
            Hizmetlerimiz
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="max-w-3xl text-3xl md:text-5xl font-extrabold tracking-tightest leading-[1.1] text-ink">
            Zeminden Yapıya, Uçtan Uca Çözümler
          </h1>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={0.08 * i}>
              <article className="group h-full rounded-2xl border border-ink/10 bg-white/60 p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-copper hover:shadow-[0_18px_40px_-20px_rgba(196,120,74,0.55)]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-copper/10 text-copper transition-colors duration-300 group-hover:bg-copper group-hover:text-white">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      {s.icon}
                    </svg>
                  </span>
                  <span className="text-sm font-bold tracking-widest text-ink/25">
                    {s.n}
                  </span>
                </div>
                <h2 className="mt-6 text-xl font-bold tracking-tight text-ink">
                  {s.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  {s.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
