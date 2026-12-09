import React, { useState } from 'react';
import { ExternalLink, Instagram, Play, Star } from 'lucide-react';
import { ASSETS, GOOGLE_REVIEWS, REELS_SHOWCASE, STORE_INFO, VIDEOS } from '../data/menuData';

export const ReviewsAndReelsSection: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [googleVideoError, setGoogleVideoError] = useState(false);

  // Duplicate list for seamless continuous horizontal auto-scroll
  const marqueeReviews = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS];

  return (
    <>
      {/* 4. Seção de Avaliações no Google */}
      <section
        id="avaliacoes"
        className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="glass-panel-glow overflow-hidden rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 border-b border-pink-200/15 pb-6 lg:grid-cols-12">
            {/* Vídeo da Seção Avaliar no Google */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-amber-300/30 bg-[#2A0927] lg:col-span-5">
              {!googleVideoError ? (
                <video
                  src={VIDEOS.googleReview}
                  autoPlay
                  loop
                  muted
                  playsInline
                  onError={() => setGoogleVideoError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={ASSETS.bananaNevada}
                  alt="Avaliações 5 estrelas no Google"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A0927]/70 via-transparent to-transparent" />
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/45 bg-amber-400/15 px-3 py-1.5 text-sm font-extrabold text-amber-300 tabular-nums">
                    <span>{STORE_INFO.googleRating}</span>
                    <Star className="h-4 w-4 fill-amber-300 text-amber-300" aria-hidden="true" />
                    <span className="text-xs font-semibold text-pink-100/85">no Google</span>
                  </span>
                  <span className="text-xs font-medium text-pink-100/80">
                    Elogios reais aos churros artesanais e pastéis do Alto Boqueirão
                  </span>
                </div>
                <h2 className="font-display mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                  Quem prova na Casa dos Churros recomenda
                </h2>
                <p className="mt-2 text-sm text-pink-100/80">
                  Já experimentou nossos churros ou pastéis? Sua avaliação 5 estrelas ajuda nossa cozinha artesanal a crescer ainda mais!
                </p>
              </div>

              <div>
                <a
                  href={STORE_INFO.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300/55 bg-gradient-to-r from-[#FFB300] to-[#D48837] px-6 py-3 text-xs font-extrabold text-[#2A0927] shadow-[0_6px_22px_rgba(255,179,0,0.35)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap sm:text-sm"
                >
                  Avaliar no Google
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Carrossel Horizontal Automático com Comentários 5 Estrelas Lado a Lado */}
          <div className="reviews-marquee-wrapper relative mt-6 overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#360E32] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#360E32] to-transparent" />

            <div className="animate-reviews-marquee gap-4 py-1">
              {marqueeReviews.map((review, index) => (
                <article
                  key={`${review.id}-${index}`}
                  className="flex w-[290px] shrink-0 flex-col justify-between rounded-2xl border border-pink-200/15 bg-white/5 p-5 transition-colors hover:border-amber-300/40 sm:w-[320px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${review.rating} de 5 estrelas`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-amber-300 text-amber-300 drop-shadow-[0_0_6px_rgba(255,179,0,0.45)]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-pink-200/65">{review.date}</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-pink-50/90">
                      “{review.text}”
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-3 border-t border-pink-200/10 pt-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E91E63] to-[#D48837] text-xs font-extrabold text-white">
                      {review.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">{review.author}</p>
                      <p className="truncate text-xs text-amber-300/90">{review.favoriteItem}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Seção Instagram & Reels */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-7 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-pink-300 uppercase">
              Bastidores, Caldas &amp; Novidades
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
              Acompanhe nossos Reels no Instagram
            </h2>
            <p className="mt-2 text-sm text-pink-100/80">
              Perfis oficiais:{' '}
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
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045] px-5 py-3 text-sm font-extrabold text-white shadow-[0_8px_24px_rgba(253,29,29,0.35)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            Seguir no Instagram
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {REELS_SHOWCASE.map((reel) => {
            const imgFailed = failedImages[reel.id];
            return (
              <a
                key={reel.id}
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel-glow group relative aspect-[9/16] overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1"
              >
                {!imgFailed ? (
                  <img
                    src={reel.image}
                    alt={reel.title}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [reel.id]: true }))}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#E91E63]/35 via-[#3B1136] to-[#3E1D12]" />
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A0927] via-[#2A0927]/30 to-black/30" />

                <div className="absolute top-3 right-3 left-3 flex items-center justify-between text-xs font-semibold text-white/90">
                  <span className="rounded-lg bg-black/45 px-2 py-1 backdrop-blur-sm tabular-nums">
                    {reel.duration}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/20 backdrop-blur-md transition-transform duration-150 group-hover:scale-110">
                    <Play className="h-4 w-4 fill-white text-white ml-0.5" aria-hidden="true" />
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
      </section>
    </>
  );
};
