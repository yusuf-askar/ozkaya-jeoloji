"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { COMPANY } from "./site";

const fieldBase =
  "w-full rounded-xl border border-ink/15 bg-white/70 px-4 py-3 text-sm text-ink placeholder-ink/35 outline-none transition-colors duration-200 focus:border-copper focus:ring-2 focus:ring-copper/30";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI only — no backend. Just acknowledge.
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="iletisim" className="relative bg-sky py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-copper">
            Bize Ulaşın
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-3xl text-3xl md:text-5xl font-extrabold tracking-tightest leading-[1.1] text-ink">
            Projenizi Birlikte Değerlendirelim
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={onSubmit}
              className="rounded-2xl border border-ink/10 bg-white/50 p-6 md:p-8 backdrop-blur-sm"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/55">
                    Ad Soyad
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Adınız Soyadınız"
                    className={fieldBase}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/55">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ornek@email.com"
                    className={fieldBase}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/55">
                  Telefon
                </label>
                <input
                  type="tel"
                  placeholder="+90 5XX XXX XX XX"
                  className={fieldBase}
                />
              </div>

              <div className="mt-5">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/55">
                  Mesaj
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Projeniz hakkında kısaca bilgi verin..."
                  className={`${fieldBase} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-copper px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-copper/90 hover:shadow-[0_12px_28px_-10px_rgba(196,120,74,0.7)] active:scale-[0.98]"
              >
                {sent ? "Mesajınız Alındı ✓" : "Gönder"}
              </button>
            </form>
          </Reveal>

          {/* Info sidebar */}
          <Reveal delay={0.15} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6 rounded-2xl border border-ink/10 bg-ink p-8 text-cream">
              <h3 className="text-lg font-bold tracking-tight text-white">
                İletişim Bilgileri
              </h3>

              <InfoRow label="Adres" value={COMPANY.address} />
              <InfoRow
                label="Telefon"
                value={COMPANY.phone}
                href={COMPANY.phoneHref}
              />
              <InfoRow
                label="Email"
                value={COMPANY.email}
                href={COMPANY.emailHref}
              />

              <div className="mt-auto pt-4 text-xs leading-relaxed text-cream/50">
                Jeoloji etüdü, zemin incelemesi ve inşaat projeleriniz için
                bizimle iletişime geçin.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">
        {label}
      </div>
      {href ? (
        <a
          href={href}
          className="mt-1 block text-sm text-cream/90 transition-colors hover:text-white"
        >
          {value}
        </a>
      ) : (
        <div className="mt-1 text-sm text-cream/90">{value}</div>
      )}
    </div>
  );
}
