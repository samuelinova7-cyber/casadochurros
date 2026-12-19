import React, { useState } from 'react';
import { Check, MessageCircle, Plus, Sparkles } from 'lucide-react';
import {
  ASSETS,
  COOKIE_TONE_FLAVORS,
  COOKIE_TONE_ITEM,
  STORE_INFO,
  VIDEOS,
  formatBRL,
} from '../data/menuData';
import type { CartAddPayload } from './MenuSection';
import { playGamePowerUp, playGameToggle } from '../utils/gameSfx';

interface CookieToneSectionProps {
  onAddToCart: (item: CartAddPayload) => void;
}

export const CookieToneSection: React.FC<CookieToneSectionProps> = ({ onAddToCart }) => {
  const [videoError, setVideoError] = useState(false);
  const [added, setAdded] = useState(false);
  const [selectedFlavorId, setSelectedFlavorId] = useState(COOKIE_TONE_FLAVORS[0].id);

  const selectedFlavor =
    COOKIE_TONE_FLAVORS.find((f) => f.id === selectedFlavorId) ?? COOKIE_TONE_FLAVORS[0];

  const dynamicWhatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Olá! Gostaria de encomendar o ${selectedFlavor.fullName} (${formatBRL(
      selectedFlavor.price
    )}) — feito sob encomenda / unidades limitadas da Casa dos Churros!`
  )}`;

  const handleAddCookieTone = () => {
    playGamePowerUp();
    onAddToCart({
      id: selectedFlavor.id,
      name: selectedFlavor.fullName,
      unitPrice: selectedFlavor.price,
      details: 'Feito sob encomenda · Unidades limitadas',
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <section
      id="cookie-tone"
      className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6 sm:pt-16"
    >
      <div className="relative overflow-hidden rounded-3xl p-[2px] shadow-[0_0_38px_rgba(255,46,126,0.35),0_0_64px_rgba(255,179,0,0.18)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-r from-[#E91E63] via-[#FFB300] to-[#FF2E7E] opacity-70 blur-sm"
        />

        <div className="glass-panel-glow relative overflow-hidden rounded-[22px] p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Vídeo do Cookietone */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-amber-300/35 bg-[#2A0927] lg:col-span-6">
              {!videoError ? (
                <video
                  src={VIDEOS.cookieVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  onError={() => setVideoError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={ASSETS.cookieNormal}
                  alt={COOKIE_TONE_ITEM.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A0927]/75 via-transparent to-transparent" />
              <span className="price-badge absolute right-3 bottom-3 rounded-xl px-3.5 py-1.5 text-base font-extrabold">
                {formatBRL(selectedFlavor.price)}
              </span>
            </div>

            {/* Informações, Sabores & Encomenda */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{COOKIE_TONE_ITEM.badge}</span>
              </div>

              <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {COOKIE_TONE_ITEM.name}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-pink-100/90 sm:text-base">
                {COOKIE_TONE_ITEM.description}
              </p>

              {/* Escolha do sabor & valor */}
              <div className="mt-5">
                <p className="mb-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
                  Escolha o sabor do seu Cookietone:
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {COOKIE_TONE_FLAVORS.map((flavor) => {
                    const active = flavor.id === selectedFlavorId;
                    return (
                      <button
                        key={flavor.id}
                        type="button"
                        onClick={() => {
                          playGameToggle(true);
                          setSelectedFlavorId(flavor.id);
                        }}
                        className={`flex flex-col items-start justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                          active
                            ? 'border-amber-300 bg-gradient-to-br from-[#E91E63]/35 to-[#D48837]/25 text-white shadow-[0_0_18px_rgba(255,179,0,0.3)]'
                            : 'border-pink-200/20 bg-white/5 text-pink-100/85 hover:bg-white/10 hover:border-pink-300/40'
                        }`}
                      >
                        <span className="text-sm font-bold text-white">{flavor.name}</span>
                        <span className="tabular-nums mt-0.5 text-sm font-extrabold text-amber-300">
                          {formatBRL(flavor.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-pink-200/80">{selectedFlavor.description}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={dynamicWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-[#112A1A] shadow-[0_6px_22px_rgba(37,211,102,0.4)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Encomendar no WhatsApp
                </a>

                <button
                  type="button"
                  onClick={handleAddCookieTone}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300/50 bg-gradient-to-r from-[#E91E63] to-[#FF2E7E] px-5 py-3 text-sm font-bold text-white shadow-[0_6px_22px_rgba(233,30,99,0.4)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Cookietone na Sacola!
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Adicionar ({formatBRL(selectedFlavor.price)})
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
