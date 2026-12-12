import React, { useEffect, useState } from 'react';
import { COOKIE_BANNER_IMAGES } from '../data/menuData';

export const CookieBannerCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % COOKIE_BANNER_IMAGES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mx-auto mb-10 max-w-4xl overflow-hidden rounded-3xl p-1 shadow-[0_0_35px_rgba(255,46,126,0.35),0_0_60px_rgba(255,179,0,0.2)]">
      {/* Glowing animated border wrapper */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#E91E63] via-[#FFB300] to-[#FF2E7E] opacity-75 blur-sm animate-pulse" />

      <div className="glass-panel-glow relative overflow-hidden rounded-[22px] p-4 sm:p-6">
        <div className="mb-4 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-300 uppercase">
            ✨ Destaque Exclusivo · Unidades Limitadas
          </span>
          <h3 className="font-display mt-2 text-xl font-extrabold text-white sm:text-2xl">
            Cookie Tone &amp; Especialidades da Casa
          </h3>
          <p className="mt-1 text-xs text-pink-100/85 sm:text-sm">
            Confira os cliques fresquinhos da nossa produção artesanal
          </p>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-pink-200/25 bg-[#2A0927] sm:aspect-[21/9]">
          {COOKIE_BANNER_IMAGES.map((imgSrc, idx) => (
            <div
              key={imgSrc}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={imgSrc}
                alt={`Destaque artesanal ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A0927]/60 via-transparent to-transparent" />
            </div>
          ))}

          {/* Dots Indicator */}
          <div className="absolute bottom-3 left-0 right-0 z-20 flex justify-center gap-2">
            {COOKIE_BANNER_IMAGES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Ir para imagem ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIndex ? 'w-6 bg-amber-300' : 'w-2 bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
