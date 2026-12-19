import React, { useState } from 'react';
import { Instagram, Play } from 'lucide-react';
import { REELS_SHOWCASE, STORE_INFO } from '../data/menuData';

export const InstagramReelsSection: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Duplicate list for seamless continuous horizontal auto-scroll
  const marqueeReels = [...REELS_SHOWCASE, ...REELS_SHOWCASE];

  return (
    <section
      id="instagram"
      aria-label="Conteúdo do Instagram"
      className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-4 sm:px-6 sm:pt-16"
    >
      <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-pink-300 uppercase">
            Bastidores, Caldas &amp; Novidades
          </p>
          <h2 className="font-display mt-1 text-2xl font-extrabold text-white sm:text-3xl">
            Nosso Instagram em Movimento
          </h2>
          <p className="mt-1.5 text-sm text-pink-100/80">
            Toque em qualquer post para abrir direto no{' '}
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-amber-300 hover:underline"
            >
              {STORE_INFO.instagramMainHandle}
            </a>{' '}
            <span aria-hidden="true">·</span>{' '}
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-pink-300 hover:underline"
            >
              {STORE_INFO.instagramSecondaryHandle}
            </a>
          </p>
        </div>

        <a
          href={STORE_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045] px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_8px_24px_rgba(253,29,29,0.35)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
        >
          <Instagram className="h-4 w-4" aria-hidden="true" />
          Seguir no Instagram
        </a>
      </div>

      {/* Carrossel Horizontal Automático com Posts Lado a Lado */}
      <div className="reels-marquee-wrapper relative overflow-hidden rounded-3xl py-2">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#2A0927] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#2A0927] to-transparent" />

        <div className="animate-reels-marquee gap-4 pr-4">
          {marqueeReels.map((reel, index) => {
            const key = `${reel.id}-${index}`;
            const imgFailed = failedImages[reel.id];
            return (
              <a
                key={key}
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir post "${reel.title}" no Instagram`}
                className="glass-panel-glow group relative aspect-[9/16] w-[220px] shrink-0 overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1 sm:w-[250px]"
              >
                {!imgFailed ? (
                  <img
                    src={reel.image}
                    alt={reel.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [reel.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#E91E63]/35 via-[#3B1136] to-[#3E1D12]" />
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A0927] via-[#2A0927]/30 to-black/30" />

                {/* Shine sweep */}
                <div
                  aria-hidden="true"
                  style={{ animationDelay: `${(index % 4) * 0.55}s` }}
                  className="animate-shine-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                <div className="absolute top-3 right-3 left-3 flex items-center justify-between text-xs font-semibold text-white/90">
                  <span className="rounded-lg bg-black/50 px-2 py-1 backdrop-blur-sm tabular-nums">
                    {reel.duration}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/20 backdrop-blur-md transition-transform duration-150 group-hover:scale-110">
                    <Play
                      className="h-4 w-4 fill-white text-white ml-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <div className="absolute right-3 bottom-3 left-3">
                  <p className="text-xs font-semibold text-amber-300 tabular-nums">
                    {reel.views} visualizações
                  </p>
                  <h3 className="font-display mt-1 text-sm font-bold text-white sm:text-base">
                    {reel.title}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-pink-100/85 line-clamp-2">
                    {reel.caption}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
