import Reveal from "./Reveal";

const STATS = [
  { value: "20+", label: "Yıl Deneyim" },
  { value: "500+", label: "Tamamlanan Proje" },
  { value: "Türkiye", label: "Geneli Hizmet" },
];

export default function About() {
  return (
    <section id="hakkimizda" className="relative bg-sky py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-copper">
            Hakkımızda
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="max-w-4xl text-3xl md:text-5xl font-extrabold tracking-tightest leading-[1.1] text-ink">
            Toprağı Tanıyan, Geleceği İnşa Eden
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-ink/65">
            Jeoloji uzmanlığı ve inşaat deneyimini tek çatı altında buluşturan
            güvenilir iş ortağınız. Zemini doğru analiz ederek sağlam, güvenli
            ve kalıcı yapılar inşa ediyoruz.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={0.1 + i * 0.08}>
              <div className="rounded-2xl border border-ink/10 bg-white/40 p-8 backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-extrabold tracking-tightest text-copper">
                  {s.value}
                </div>
                <div className="mt-2 text-sm font-medium uppercase tracking-[0.15em] text-ink/60">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
