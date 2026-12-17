import React, { useState } from 'react';
import { ExternalLink, MessageCircle, ShoppingBag } from 'lucide-react';
import { ASSETS, STORE_INFO, VIDEOS } from '../data/menuData';

export const IfoodSection: React.FC = () => {
  const [videoError, setVideoError] = useState(false);

  return (
    <section id="ifood" className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="glass-panel-glow overflow-hidden rounded-3xl border border-[#EA1D2C]/45 p-6 sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-pink-200/20 bg-[#2A0927] lg:col-span-6">
            {!videoError ? (
              <video
                src={VIDEOS.ifoodHighlight}
                autoPlay
                loop
                muted
                playsInline
                onError={() => setVideoError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={ASSETS.copoBandeja}
                alt="Delivery Casa dos Churros no iFood"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A0927]/75 via-transparent to-transparent" />
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-wider text-amber-300 uppercase">
              Delivery Rápido · Curitiba
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-extrabold text-white sm:text-4xl">
              Peça no iFood e receba quentinho em casa
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-pink-100/85 sm:text-base">
              Embalagem especial para manter nossos churros, cookies e porções sempre sequinhos e crocantes até a sua porta. Peça pelo iFood, 99Food ou direto no nosso WhatsApp.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={STORE_INFO.ifoodUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ifood-glow-btn animate-ifood-pulse inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold text-white whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                PEDIR AGORA NO iFOOD
              </a>

              <a
                href={STORE_INFO.ninetyNineFoodUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-xs font-bold text-pink-50 hover:border-amber-300/60 whitespace-nowrap sm:text-sm"
              >
                99Food
                <ExternalLink className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              </a>

              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel inline-flex items-center gap-1.5 rounded-xl border-emerald-400/45 px-4 py-3 text-xs font-bold text-pink-50 hover:border-emerald-400/75 whitespace-nowrap sm:text-sm"
              >
                WhatsApp
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
