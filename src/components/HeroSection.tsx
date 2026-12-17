import React, { useState } from 'react';
import { ArrowDown, ExternalLink, MessageCircle } from 'lucide-react';
import { ASSETS, STORE_INFO, VIDEOS } from '../data/menuData';
import { playGameCoin } from '../utils/gameSfx';

export type MenuFilterCategory =
  | 'all'
  | 'especiais'
  | 'gourmet'
  | 'tradicional'
  | 'cookies'
  | 'porcoes'
  | 'bebidas';

interface HeroSectionProps {
  onSelectCategory: (category: MenuFilterCategory | null) => void;
}

const QUICK_CATEGORIES: { id: MenuFilterCategory; emoji: string; label: string }[] = [
  { id: 'especiais', emoji: '✨', label: 'Especiais da Casa' },
  { id: 'gourmet', emoji: '🍫', label: 'Churros Gourmet' },
  { id: 'tradicional', emoji: '🥖', label: 'Tradicionais' },
  { id: 'cookies', emoji: '🍪', label: 'Menu de Cookies' },
  { id: 'porcoes', emoji: '🥟', label: 'Porções & Pastéis' },
  { id: 'bebidas', emoji: '🥤', label: 'Bebidas' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectCategory }) => {
  const [heroVideoError, setHeroVideoError] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [logoImgError, setLogoImgError] = useState(false);

  const handleQuickJump = (cat: MenuFilterCategory) => {
    playGameCoin();
    onSelectCategory(cat);
    const menuEl = document.getElementById('cardapio-opcoes');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-pink-200/15 pt-10 pb-16 sm:pt-14 sm:pb-20"
    >
      {/* Hero Animated Video Backdrop + Scrim */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {!heroVideoError ? (
          <video
            src={VIDEOS.heroAnime}
            autoPlay
            loop
            muted
            playsInline
            onError={() => setHeroVideoError(true)}
            className="h-full w-full object-cover object-center opacity-50"
          />
        ) : !heroImgError ? (
          <img
            src={ASSETS.heroFantasia}
            alt="Cenário ilustrado do Mundo Doce da Casa dos Churros"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="h-full w-full object-cover object-center opacity-40"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#3B1136] via-[#2A0927] to-[#3E1D12]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2A0927]/82 via-[#2A0927]/68 to-[#2A0927]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(233,30,99,0.22),transparent_65%)]" />
      </div>

      {/* Subtle Twinkling Confectionery Stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <span
          className="animate-twinkle absolute top-[12%] left-[10%] h-2 w-2 rounded-full bg-amber-300"
          style={{ animationDelay: '0s' }}
        />
        <span
          className="animate-twinkle absolute top-[20%] right-[14%] h-2.5 w-2.5 rounded-full bg-pink-400"
          style={{ animationDelay: '0.9s' }}
        />
        <span
          className="animate-twinkle absolute top-[55%] left-[7%] h-1.5 w-1.5 rounded-full bg-pink-200"
          style={{ animationDelay: '1.6s' }}
        />
        <span
          className="animate-twinkle absolute bottom-[22%] right-[10%] h-2 w-2 rounded-full bg-amber-200"
          style={{ animationDelay: '2.2s' }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6">
        {/* Logo Central Animada com a Imagem Oficial */}
        <div className="relative mb-6">
          <div className="animate-logo-aura relative h-32 w-32 overflow-hidden rounded-full border-2 border-pink-400/80 bg-[#3B1136] p-1 sm:h-40 sm:w-40">
            {!logoImgError ? (
              <img
                src={ASSETS.logoEmblem}
                alt="Logo oficial da Casa dos Churros"
                referrerPolicy="no-referrer"
                onError={() => setLogoImgError(true)}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#E91E63] to-[#D48837] font-display text-2xl font-extrabold text-white">
                CC
              </div>
            )}
          </div>
        </div>

        <p className="mb-2 text-xs font-semibold tracking-wider text-amber-300 uppercase sm:text-sm">
          Doces &amp; Churros Artesanais · Alto Boqueirão, Curitiba
        </p>

        <h1 className="font-display max-w-3xl text-3xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
          {STORE_INFO.slogan}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-pink-100/95 sm:text-lg">
          Entre no universo doce da <strong className="font-semibold text-white">Casa dos Churros</strong>: massa
          artesanal quentinha, recheios generosos de doce de leite, Nutella e chocolate, além de pastéis fritos na hora.
        </p>

        {/* Chamada Principal + Plataformas de Delivery */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#cardapio-opcoes"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#E91E63] to-[#FF2E7E] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_28px_rgba(233,30,99,0.45)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            Explorar Cardápio Digital
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={STORE_INFO.ninetyNineFoodUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-pink-50 transition-all duration-150 hover:-translate-y-0.5 hover:border-amber-300/60 whitespace-nowrap shrink-0"
          >
            Pedir no 99Food
            <ExternalLink className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
          </a>

          <a
            href={STORE_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel inline-flex items-center gap-1.5 rounded-xl border-emerald-400/45 px-4 py-3 text-sm font-semibold text-pink-50 transition-all duration-150 hover:-translate-y-0.5 hover:border-emerald-400/75 whitespace-nowrap shrink-0"
          >
            Pedir pelo WhatsApp
            <MessageCircle className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          </a>
        </div>

        {/* Atalhos Rápidos com Emoji para as Seções do Cardápio */}
        <div
          aria-label="Atalhos rápidos do cardápio"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {QUICK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleQuickJump(cat.id)}
              className="glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-pink-100 transition-all duration-150 hover:-translate-y-0.5 hover:border-pink-400/65 hover:text-white whitespace-nowrap shrink-0 sm:text-sm"
            >
              <span aria-hidden="true">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Decorative Flowing Caramel & Chocolate Wave */}
      <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 left-0 z-0 opacity-35">
        <svg viewBox="0 0 1440 70" fill="none" className="h-10 w-full sm:h-14" preserveAspectRatio="none">
          <path
            d="M0 32C180 68 360 4 540 34C720 64 900 10 1080 38C1260 66 1360 22 1440 32V70H0V32Z"
            fill="url(#caramelRiver)"
          />
          <defs>
            <linearGradient id="caramelRiver" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3E1D12" />
              <stop offset="0.5" stopColor="#D48837" />
              <stop offset="1" stopColor="#E91E63" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};
