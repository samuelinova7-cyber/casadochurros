import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  CupSoda,
  MessageCircle,
  Plus,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  ASSETS,
  BEBIDAS_ITEMS,
  COOKIES_ITEMS,
  ESPECIAIS_ITEMS,
  GOURMET_BASE_PRICE,
  GOURMET_FLAVORS,
  GOURMET_SHOWCASE_IMAGES,
  GOURMET_SIMPLE_TOPPINGS,
  GOURMET_SPECIAL_TOPPINGS,
  MenuItem,
  PASTEIS_ITEMS,
  PORCOES_ITEMS,
  RECHEIOS_EXTRAS,
  STORE_INFO,
  TRADICIONAL_ITEMS,
  VIDEOS,
  formatBRL,
} from '../data/menuData';
import type { MenuFilterCategory } from './HeroSection';
import { CookieBannerCarousel } from './CookieBannerCarousel';
import { playGameCoin, playGamePowerUp, playGameToggle } from '../utils/gameSfx';

interface GlowingThumbProps {
  src?: string;
  images?: string[];
  video?: string;
  alt: string;
  index?: number;
  sizeClass?: string;
  onInspect?: (src: string, title: string) => void;
}

const GlowingMenuThumb: React.FC<GlowingThumbProps> = ({
  src,
  images,
  video,
  alt,
  index = 0,
  sizeClass = 'h-20 w-20 sm:h-24 sm:w-24',
  onInspect,
}) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [videoError, setVideoError] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  const slideList = images && images.length > 0 ? images : src ? [src] : [];
  const hasMultiple = slideList.length > 1;
  const activeSrc = slideList[slideIndex % Math.max(slideList.length, 1)];

  useEffect(() => {
    if (!hasMultiple) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slideList.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [hasMultiple, slideList.length]);

  if (slideList.length === 0 && !video) return null;

  return (
    <button
      type="button"
      onClick={() => {
        if (activeSrc && onInspect) {
          playGameToggle(true);
          onInspect(activeSrc, alt);
        }
      }}
      style={{ animationDelay: `${(index % 4) * 0.35}s` }}
      aria-label={`Ampliar foto de ${alt}`}
      className={`animate-float-card group relative shrink-0 overflow-hidden rounded-2xl p-[2px] shadow-[0_0_22px_rgba(255,46,126,0.45),0_0_32px_rgba(255,179,0,0.2)] transition-transform duration-200 hover:scale-105 ${sizeClass}`}
    >
      <div
        aria-hidden="true"
        style={{ animationDelay: `${index * 0.25}s` }}
        className="animate-showcase-aura pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF2E7E] via-[#FFB300] to-[#E91E63] blur-[2px]"
      />
      <div className="relative h-full w-full overflow-hidden rounded-[14px] bg-[#2A0927]">
        {video && !videoError ? (
          <video
            src={video}
            autoPlay
            loop
            muted
            playsInline
            onError={() => setVideoError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
          />
        ) : slideList.length > 0 ? (
          slideList.map((imgUrl, idx) => {
            const isCurrent = idx === slideIndex % slideList.length;
            const failed = imgErrors[imgUrl];
            return (
              <div
                key={imgUrl}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {!failed ? (
                  <img
                    src={imgUrl}
                    alt={hasMultiple ? `${alt} — foto ${idx + 1}` : alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [imgUrl]: true }))
                    }
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#E91E63]/35 via-[#3B1136] to-[#3E1D12]" />
                )}
              </div>
            );
          })
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#E91E63]/35 via-[#3B1136] to-[#3E1D12]" />
        )}
        <div
          aria-hidden="true"
          style={{ animationDelay: `${index * 0.45}s` }}
          className="animate-shine-sweep pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />
        {hasMultiple && (
          <div className="absolute right-0 bottom-1.5 left-0 z-20 flex justify-center gap-1">
            {slideList.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  idx === slideIndex % slideList.length
                    ? 'w-3.5 bg-amber-300'
                    : 'w-1.5 bg-white/55'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </button>
  );
};

interface ChurroToppingsPanelProps {
  simpleId: string;
  onSelectSimple: (id: string) => void;
  specialIds: string[];
  onToggleSpecial: (id: string) => void;
  headingPrefix?: string;
  compact?: boolean;
}

const ChurroToppingsPanel: React.FC<ChurroToppingsPanelProps> = ({
  simpleId,
  onSelectSimple,
  specialIds,
  onToggleSpecial,
  headingPrefix = 'churro',
  compact = false,
}) => {
  return (
    <div className={compact ? 'mt-5 space-y-4 border-t border-pink-200/15 pt-5' : 'space-y-6'}>
      <div className="rounded-2xl border border-pink-200/15 bg-[#2A0927]/55 p-4">
        <h4 className="text-sm font-bold text-amber-300">
          Complementos Simples (Inclusos)
        </h4>
        <p className="mt-0.5 text-xs text-pink-100/75">
          Escolha 1 complemento crocante sem custo extra para finalizar seu {headingPrefix}.
        </p>
        <div
          className={`mt-3 grid gap-2 ${
            compact ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'
          }`}
        >
          {GOURMET_SIMPLE_TOPPINGS.map((top) => {
            const active = simpleId === top.id;
            return (
              <button
                key={top.id}
                type="button"
                onClick={() => {
                  playGameToggle(true);
                  onSelectSimple(top.id);
                }}
                className={`rounded-xl border px-3 py-2 text-center text-xs font-semibold transition-all ${
                  active
                    ? 'border-amber-300 bg-amber-400/20 text-amber-200'
                    : 'border-pink-200/15 bg-white/5 text-pink-100/80 hover:bg-white/10'
                }`}
              >
                {top.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-pink-200/15 bg-[#2A0927]/55 p-4">
        <h4 className="text-sm font-bold text-amber-300">
          Complementos &amp; Adicionais Especiais (Opcionais)
        </h4>
        <p className="mt-0.5 text-xs text-pink-100/75">
          Combine quantos adicionais especiais desejar (Kit Kat, Mini Oreo, Kinder Chocolate, paçoca e mais).
        </p>
        <div
          className={`mt-3 grid gap-2 ${
            compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {GOURMET_SPECIAL_TOPPINGS.map((spec) => {
            const active = specialIds.includes(spec.id);
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => {
                  playGameToggle(!active);
                  onToggleSpecial(spec.id);
                }}
                className={`flex items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-all ${
                  active
                    ? 'border-amber-300 bg-amber-400/20 text-white'
                    : 'border-pink-200/15 bg-white/5 text-pink-100/80 hover:bg-white/10'
                }`}
              >
                <span className="truncate pr-2">{spec.name}</span>
                <span className="tabular-nums shrink-0 text-amber-300">
                  +{formatBRL(spec.extraPrice)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export interface CartAddPayload {
  id: string;
  name: string;
  unitPrice: number;
  details?: string;
}

export interface OrderExtras {
  ketchup: boolean;
  maionese: boolean;
  guardanapos: boolean;
  notes: string;
}

interface MenuSectionProps {
  activeCategory: MenuFilterCategory | null;
  onSelectCategory: (category: MenuFilterCategory | null) => void;
  onAddToCart: (item: CartAddPayload) => void;
  orderExtras: OrderExtras;
  onUpdateExtras: (updater: (prev: OrderExtras) => OrderExtras) => void;
}

const SECTION_BUTTONS: {
  id: MenuFilterCategory;
  emoji: string;
  label: string;
  subtitle: string;
}[] = [
  { id: 'especiais', emoji: '✨', label: 'Destaques & Especiais', subtitle: 'Banana Nevada, Copo & Bandejas' },
  { id: 'gourmet', emoji: '🍫', label: 'Churro Gourmet', subtitle: 'Recheios, complementos & adicionais' },
  { id: 'tradicional', emoji: '🥖', label: 'Tradicional & Extras', subtitle: 'Clássicos + Potinhos 30g' },
  { id: 'cookies', emoji: '🍪', label: 'Menu de Cookies', subtitle: 'Cookie Tone & Cookies recheados' },
  { id: 'porcoes', emoji: '🥟', label: 'Porções & Pastéis', subtitle: 'Porções individual/família & pastéis' },
  { id: 'bebidas', emoji: '🥤', label: 'Bebidas', subtitle: 'Refrigerantes, Sucos & Água' },
  { id: 'all', emoji: '📋', label: 'Ver Tudo', subtitle: 'Abrir todas as listas' },
];

export const MenuSection: React.FC<MenuSectionProps> = ({
  activeCategory,
  onSelectCategory,
  onAddToCart,
  orderExtras,
  onUpdateExtras,
}) => {
  const [menuVideoError, setMenuVideoError] = useState(false);
  const [selectedFlavorsById, setSelectedFlavorsById] = useState<Record<string, string>>({});
  const [gourmetSlideIndex, setGourmetSlideIndex] = useState(0);
  const [zoomedPhoto, setZoomedPhoto] = useState<{ src: string; title: string } | null>(null);

  // Interactive state for "Monte seu Churro Gourmet"
  const [selectedFlavorId, setSelectedFlavorId] = useState(GOURMET_FLAVORS[0].id);
  const [selectedSimpleId, setSelectedSimpleId] = useState(GOURMET_SIMPLE_TOPPINGS[0].id);
  const [selectedSpecialIds, setSelectedSpecialIds] = useState<string[]>([]);

  // Topping selections shared within Especiais & Tradicional churro blocks
  const [especiaisSimpleId, setEspeciaisSimpleId] = useState(GOURMET_SIMPLE_TOPPINGS[0].id);
  const [especiaisSpecialIds, setEspeciaisSpecialIds] = useState<string[]>([]);
  const [tradicionalSimpleId, setTradicionalSimpleId] = useState(GOURMET_SIMPLE_TOPPINGS[0].id);
  const [tradicionalSpecialIds, setTradicionalSpecialIds] = useState<string[]>([]);

  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setGourmetSlideIndex((prev) => (prev + 1) % GOURMET_SHOWCASE_IMAGES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!zoomedPhoto) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedPhoto(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [zoomedPhoto]);

  const calcSpecialsSum = (ids: string[]) =>
    ids.reduce((sum, id) => {
      const found = GOURMET_SPECIAL_TOPPINGS.find((t) => t.id === id);
      return sum + (found ? found.extraPrice : 0);
    }, 0);

  const getSimpleName = (id: string) =>
    (GOURMET_SIMPLE_TOPPINGS.find((t) => t.id === id) ?? GOURMET_SIMPLE_TOPPINGS[0]).name;

  const getSpecialNames = (ids: string[]) =>
    ids
      .map((id) => GOURMET_SPECIAL_TOPPINGS.find((t) => t.id === id)?.name)
      .filter((name): name is string => Boolean(name));

  const selectedFlavor = useMemo(
    () => GOURMET_FLAVORS.find((f) => f.id === selectedFlavorId) ?? GOURMET_FLAVORS[0],
    [selectedFlavorId]
  );

  const selectedSimple = useMemo(
    () =>
      GOURMET_SIMPLE_TOPPINGS.find((t) => t.id === selectedSimpleId) ??
      GOURMET_SIMPLE_TOPPINGS[0],
    [selectedSimpleId]
  );

  const gourmetTotal = useMemo(
    () => GOURMET_BASE_PRICE + selectedFlavor.extraPrice + calcSpecialsSum(selectedSpecialIds),
    [selectedFlavor, selectedSpecialIds]
  );

  const especiaisExtrasTotal = useMemo(
    () => calcSpecialsSum(especiaisSpecialIds),
    [especiaisSpecialIds]
  );

  const tradicionalExtrasTotal = useMemo(
    () => calcSpecialsSum(tradicionalSpecialIds),
    [tradicionalSpecialIds]
  );

  const toggleInList = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    id: string
  ) => {
    setter((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const triggerAddedFeedback = (id: string, payload: CartAddPayload, isPowerUp = false) => {
    if (isPowerUp) {
      playGamePowerUp();
    } else {
      playGameCoin();
    }
    onAddToCart(payload);
    setRecentlyAddedId(id);
    window.setTimeout(() => {
      setRecentlyAddedId((cur) => (cur === id ? null : cur));
    }, 1200);
  };

  const handleToggleSection = (category: MenuFilterCategory) => {
    const isClosing = activeCategory === category;
    playGameToggle(!isClosing);
    onSelectCategory(isClosing ? null : category);
  };

  const buildChurroDetails = (
    simpleId: string,
    specialIds: string[],
    flavorLabel?: string
  ) => {
    const specialNames = getSpecialNames(specialIds);
    const parts = [
      ...(flavorLabel ? [`Recheio: ${flavorLabel}`] : []),
      `Complemento incluso: ${getSimpleName(simpleId)}`,
      ...(specialNames.length > 0 ? [`Adicionais: ${specialNames.join(', ')}`] : []),
    ];
    return parts.join(' · ');
  };

  const getSelectedFlavor = (item: MenuItem) =>
    selectedFlavorsById[item.id] ?? item.flavors?.[0]?.name ?? '';

  const handleAddBandeja = (item: MenuItem) => {
    const chosenFlavor = getSelectedFlavor(item);
    const flavorObj = item.flavors?.find((f) => f.name === chosenFlavor);
    const allowsSpecials = item.allowSpecialToppings !== false;
    const activeSpecialIds = allowsSpecials ? especiaisSpecialIds : [];
    const total =
      item.price + (flavorObj?.extraPrice ?? 0) + (allowsSpecials ? especiaisExtrasTotal : 0);
    const key = `${item.id}-${chosenFlavor}-${especiaisSimpleId}-${[...activeSpecialIds].sort().join(',')}`;
    triggerAddedFeedback(item.id, {
      id: key,
      name: item.name,
      unitPrice: total,
      details: buildChurroDetails(especiaisSimpleId, activeSpecialIds, chosenFlavor),
    });
  };

  const handleAddEspecialChurro = (item: MenuItem) => {
    const total = item.price + especiaisExtrasTotal;
    const key = `${item.id}-${especiaisSimpleId}-${[...especiaisSpecialIds].sort().join(',')}`;
    triggerAddedFeedback(item.id, {
      id: key,
      name: item.name,
      unitPrice: total,
      details: buildChurroDetails(especiaisSimpleId, especiaisSpecialIds),
    });
  };

  const handleAddTradicionalChurro = (item: MenuItem) => {
    const total = item.price + tradicionalExtrasTotal;
    const key = `${item.id}-${tradicionalSimpleId}-${[...tradicionalSpecialIds].sort().join(',')}`;
    triggerAddedFeedback(item.id, {
      id: key,
      name: item.name,
      unitPrice: total,
      details: buildChurroDetails(tradicionalSimpleId, tradicionalSpecialIds),
    });
  };

  const handleAddCustomGourmet = () => {
    const details = buildChurroDetails(
      selectedSimpleId,
      selectedSpecialIds,
      selectedFlavor.name
    );
    triggerAddedFeedback(
      'custom-gourmet',
      {
        id: `gourmet-${selectedFlavor.id}-${selectedSimple.id}-${[...selectedSpecialIds].sort().join(',')}`,
        name: 'Churro Gourmet Personalizado',
        unitPrice: gourmetTotal,
        details,
      },
      true
    );
  };

  const showBlock = (cat: MenuFilterCategory) =>
    activeCategory === 'all' || activeCategory === cat;

  return (
    <section id="cardapio" className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Vídeo Destaque Acima da Seção de Opções do Cardápio */}
      <div className="glass-panel-glow mb-10 overflow-hidden rounded-3xl p-4 sm:p-6">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-pink-200/20 bg-[#2A0927] lg:col-span-6">
            {!menuVideoError ? (
              <video
                src={VIDEOS.menuHighlight}
                autoPlay
                loop
                muted
                playsInline
                onError={() => setMenuVideoError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={ASSETS.gourmetTradicional}
                alt="Destaques do cardápio Casa dos Churros"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A0927]/70 via-transparent to-transparent" />
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
              Produção Artesanal Diária
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Cardápio Digital Completo
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-pink-100/85 sm:text-base">
              Aperte qualquer botão de categoria abaixo para abrir a lista com descrições e preços, personalizar recheios, complementos, adicionais e sachês (ketchup, maionese e guardanapos) para enviar ao WhatsApp ou pedir pelo iFood.
            </p>
          </div>
        </div>
      </div>

      {/* Bloco de Carrossel Alternante com Efeito de Brilho Acima do Cardápio */}
      <CookieBannerCarousel />

      {/* Botões de Seções do Cardápio com Emojis (Cardápio inicia fechado) */}
      <div id="cardapio-opcoes" className="mb-8 scroll-mt-24">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold tracking-wider text-pink-200/85 uppercase">
            Toque em uma categoria para abrir ou fechar as opções:
          </p>
          {activeCategory !== null && (
            <button
              type="button"
              onClick={() => handleToggleSection(activeCategory)}
              className="text-xs font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4"
            >
              Fechar cardápio
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Seções do cardápio"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
        >
          {SECTION_BUTTONS.map((btn) => {
            const active = activeCategory === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleToggleSection(btn.id)}
                className={`group flex flex-col items-start justify-between rounded-2xl border p-3.5 text-left transition-all duration-150 ${
                  active
                    ? 'border-pink-400 bg-gradient-to-br from-[#E91E63]/35 via-[#FF2E7E]/25 to-[#D48837]/25 text-white shadow-[0_0_24px_rgba(233,30,99,0.4)] -translate-y-0.5'
                    : 'glass-panel text-pink-100/85 hover:border-pink-300/45 hover:text-white hover:-translate-y-0.5'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-2xl leading-none" aria-hidden="true">
                    {btn.emoji}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-amber-300 transition-transform duration-200 ${
                      active ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2.5 w-full">
                  <span className="font-display block text-sm font-bold text-white leading-tight">
                    {btn.label}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-pink-100/70 line-clamp-1">
                    {btn.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Estado Fechado por Padrão */}
      {activeCategory === null ? (
        <div className="glass-panel rounded-2xl px-5 py-6 text-center">
          <p className="font-display text-base font-bold text-white sm:text-lg">
            Cardápio pronto para explorar
          </p>
          <p className="mt-1 text-xs text-pink-100/75 sm:text-sm">
            Selecione qualquer botão acima para visualizar a lista de sabores, complementos e preços.
          </p>
        </div>
      ) : (
        /* Opções em Lista Sem Imagem, Apenas Mostrando o Preço */
        <div className="space-y-10">
          {/* BLOCO 1: Destaques & Especiais da Casa */}
          {showBlock('especiais') && (
            <div id="destaques" className="glass-panel-glow rounded-3xl p-5 sm:p-8">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-b border-pink-200/15 pb-3">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    ✨ Destaques &amp; Especiais da Casa
                  </h3>
                  <p className="mt-1 text-xs text-pink-100/75 sm:text-sm">
                    Criações autorais, copos recheados e bandejas para compartilhar ou presentear.
                  </p>
                </div>
                <span className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                  Lista de preços
                </span>
              </div>

              <ul className="divide-y divide-pink-200/12">
                {ESPECIAIS_ITEMS.map((item, idx) => {
                  const hasFlavors = Boolean(item.flavors && item.flavors.length > 0);
                  const isChurro = item.isChurro !== false;
                  const allowsSpecials = isChurro && item.allowSpecialToppings !== false;
                  const chosenFlavor = hasFlavors ? getSelectedFlavor(item) : '';
                  const selectedFlavorExtra =
                    hasFlavors
                      ? item.flavors!.find((f) => f.name === chosenFlavor)?.extraPrice ?? 0
                      : 0;
                  const displayPrice =
                    item.price + selectedFlavorExtra + (allowsSpecials ? especiaisExtrasTotal : 0);
                  const isAdded = recentlyAddedId === item.id;
                  const whatsappText = isChurro
                    ? `Olá! Gostaria de saber o valor e encomendar: ${item.name} (${buildChurroDetails(
                        especiaisSimpleId,
                        allowsSpecials ? especiaisSpecialIds : [],
                        chosenFlavor || undefined
                      )})`
                    : `Olá! Gostaria de saber o valor e encomendar: ${item.name}`;

                  return (
                    <li
                      key={item.id}
                      className="flex flex-col justify-between gap-4 py-4 first:pt-1 last:pb-1 sm:flex-row sm:items-center"
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-3.5 sm:items-center">
                        <GlowingMenuThumb
                          src={item.image}
                          images={item.images}
                          alt={item.name}
                          index={idx}
                          onInspect={(src, title) => setZoomedPhoto({ src, title })}
                        />

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h4 className="font-display text-base font-bold text-white sm:text-lg">
                              {item.name}
                            </h4>
                            {item.highlightTag && (
                              <span className="text-[11px] font-extrabold tracking-wider text-pink-400 uppercase">
                                · {item.highlightTag}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-pink-100/80 sm:text-sm">
                            {item.description}
                          </p>
                          {isChurro && (
                            <p className="mt-1 text-[11px] font-semibold text-amber-300/90">
                              {allowsSpecials ? (
                                <>
                                  Inclui complemento simples: {getSimpleName(especiaisSimpleId)}
                                  {especiaisSpecialIds.length > 0
                                    ? ` · +${especiaisSpecialIds.length} adicional(is) (${formatBRL(especiaisExtrasTotal)})`
                                    : ''}
                                </>
                              ) : (
                                <>
                                  Somente complemento simples: {getSimpleName(especiaisSimpleId)} (sem adicionais especiais)
                                </>
                              )}
                            </p>
                          )}

                          {hasFlavors && item.flavors && (
                            <div className="mt-3 max-w-xs">
                              <label
                                htmlFor={`flavor-${item.id}`}
                                className="mb-1 block text-xs font-semibold text-amber-200"
                              >
                                {item.flavorLabel ?? 'Escolha o recheio (60g):'}
                              </label>
                              <select
                                id={`flavor-${item.id}`}
                                value={chosenFlavor}
                                onChange={(e) =>
                                  setSelectedFlavorsById((prev) => ({
                                    ...prev,
                                    [item.id]: e.target.value,
                                  }))
                                }
                                className="w-full rounded-xl border border-pink-200/25 bg-[#2A0927]/90 px-3 py-2 text-xs font-medium text-white focus:border-pink-400 focus:outline-none"
                              >
                                {item.flavors.map((flav) => (
                                  <option key={flav.name} value={flav.name}>
                                    {flav.name}
                                    {flav.extraPrice > 0 ? ` (+${formatBRL(flav.extraPrice)})` : ' (Incluso)'}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                        {item.price > 0 ? (
                          <>
                            <span className="price-badge rounded-xl px-3.5 py-1.5 text-sm font-extrabold whitespace-nowrap">
                              {item.id === 'bandeja-espanhois' &&
                              selectedFlavorExtra === 0 &&
                              especiaisExtrasTotal === 0
                                ? `A partir de ${formatBRL(displayPrice)}`
                                : formatBRL(displayPrice)}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                hasFlavors
                                  ? handleAddBandeja(item)
                                  : isChurro
                                  ? handleAddEspecialChurro(item)
                                  : triggerAddedFeedback(item.id, {
                                      id: item.id,
                                      name: item.name,
                                      unitPrice: item.price,
                                    })
                              }
                              className="inline-flex items-center gap-1.5 rounded-xl border border-pink-300/35 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-gradient-to-r hover:from-[#E91E63] hover:to-[#FF2E7E] hover:border-transparent whitespace-nowrap"
                            >
                              {isAdded ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                                  Adicionado
                                </>
                              ) : (
                                <>
                                  <Plus className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                                  Adicionar
                                </>
                              )}
                            </button>
                          </>
                        ) : (
                          <a
                            href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-extrabold text-[#112A1A] shadow-[0_4px_16px_rgba(37,211,102,0.35)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Consultar no WhatsApp
                          </a>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Complementos Simples & Adicionais Especiais aplicados aos Churros desta seção */}
              <div className="mt-6 border-t border-pink-200/15 pt-5">
                <p className="mb-3 text-xs font-semibold text-pink-100/80 sm:text-sm">
                  Todos os churros desta seção incluem <strong className="text-amber-300">1 complemento simples grátis</strong> e permitem adicionar <strong className="text-amber-300">complementos especiais</strong> (exceto o Combo Família, que acompanha somente complementos simples):
                </p>
                <ChurroToppingsPanel
                  simpleId={especiaisSimpleId}
                  onSelectSimple={setEspeciaisSimpleId}
                  specialIds={especiaisSpecialIds}
                  onToggleSpecial={(id) => toggleInList(setEspeciaisSpecialIds, id)}
                  headingPrefix="churro especial"
                />
              </div>
            </div>
          )}

          {/* BLOCO 2: Churro Gourmet (Bloco compacto com as 3 fotos alternando + detalhes de Recheios e Complementos) */}
          {showBlock('gourmet') && (
            <div className="glass-panel-glow rounded-3xl p-5 sm:p-8">
              <div className="mb-6 flex flex-col justify-between gap-5 border-b border-pink-200/15 pb-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  {/* Bloco compacto com as 3 imagens de Churros Gourmet alternando com brilho e animação */}
                  <div className="animate-float-card relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl p-[2px] shadow-[0_0_26px_rgba(255,46,126,0.48),0_0_38px_rgba(255,179,0,0.24)] sm:h-28 sm:w-32">
                    <div
                      aria-hidden="true"
                      className="animate-showcase-aura pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF2E7E] via-[#FFB300] to-[#E91E63] blur-[2px]"
                    />
                    <div className="relative h-full w-full overflow-hidden rounded-[14px] bg-[#2A0927]">
                      {GOURMET_SHOWCASE_IMAGES.map((slide, idx) => (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => {
                            playGameToggle(true);
                            setZoomedPhoto({ src: slide.src, title: 'Churro Gourmet Artesanal' });
                          }}
                          aria-label={`Ampliar foto ${idx + 1} do Churro Gourmet`}
                          className={`absolute inset-0 transition-all duration-700 ${
                            idx === gourmetSlideIndex
                              ? 'opacity-100 scale-100 z-10'
                              : 'opacity-0 scale-105 z-0 pointer-events-none'
                          }`}
                        >
                          <img
                            src={slide.src}
                            alt={slide.caption}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center"
                          />
                        </button>
                      ))}
                      <div
                        aria-hidden="true"
                        className="animate-shine-sweep pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                      />
                      <div className="absolute right-0 bottom-1.5 left-0 z-20 flex justify-center gap-1">
                        {GOURMET_SHOWCASE_IMAGES.map((_, idx) => (
                          <span
                            key={idx}
                            className={`h-1.5 rounded-full transition-all ${
                              idx === gourmetSlideIndex ? 'w-4 bg-amber-300' : 'w-1.5 bg-white/55'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                      MAIS PEDIDO · A partir de {formatBRL(GOURMET_BASE_PRICE)}
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                      🍫 Churro Gourmet — Recheios &amp; Complementos
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-pink-100/85 sm:text-sm">
                      Massa crocante por fora e macia por dentro com <strong className="text-white">recheio interno caprichado + cobertura especial por fora + 1 complemento simples incluso</strong>.
                    </p>
                  </div>
                </div>

                <span className="price-badge self-start rounded-xl px-4 py-1.5 text-base font-extrabold whitespace-nowrap sm:self-center">
                  {formatBRL(gourmetTotal)}
                </span>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl border border-pink-200/15 bg-[#2A0927]/55 p-4">
                  <h4 className="text-sm font-bold text-amber-300">
                    1. Escolha do Recheio &amp; Cobertura (6 opções)
                  </h4>
                  <p className="mt-0.5 text-xs text-pink-100/75">
                    Doce de Leite Tradicional e Chocolate já inclusos no valor base; sabores especiais com adicional destacado.
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {GOURMET_FLAVORS.map((flavor) => {
                      const active = selectedFlavorId === flavor.id;
                      return (
                        <button
                          key={flavor.id}
                          type="button"
                          onClick={() => setSelectedFlavorId(flavor.id)}
                          className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all sm:text-sm ${
                            active
                              ? 'border-pink-400 bg-pink-500/25 text-white shadow-[0_0_18px_rgba(233,30,99,0.3)]'
                              : 'border-pink-200/15 bg-white/5 text-pink-100/85 hover:bg-white/10'
                          }`}
                        >
                          <span className="truncate pr-2">{flavor.name}</span>
                          <span className="tabular-nums shrink-0 text-amber-300">
                            {flavor.extraPrice > 0 ? `+${formatBRL(flavor.extraPrice)}` : 'Incluso'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <ChurroToppingsPanel
                  simpleId={selectedSimpleId}
                  onSelectSimple={setSelectedSimpleId}
                  specialIds={selectedSpecialIds}
                  onToggleSpecial={(id) => toggleInList(setSelectedSpecialIds, id)}
                  headingPrefix="churro gourmet"
                />

                <div className="flex flex-col items-stretch justify-between gap-3 border-t border-pink-200/15 pt-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs text-pink-100/75">
                      Selecionado: {selectedFlavor.name} · {selectedSimple.name}
                    </p>
                    <p className="font-display tabular-nums text-2xl font-extrabold text-amber-300">
                      {formatBRL(gourmetTotal)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddCustomGourmet}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E91E63] to-[#FF2E7E] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_22px_rgba(233,30,99,0.45)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    {recentlyAddedId === 'custom-gourmet' ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Churro Gourmet Adicionado!
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Adicionar Gourmet ao Pedido
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* BLOCO 3: Churro Tradicional & Recheios Extras */}
          {showBlock('tradicional') && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="glass-panel rounded-3xl p-6 lg:col-span-6">
                <div className="mb-4 flex items-baseline justify-between gap-2 border-b border-pink-200/15 pb-3">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">🥖 Churro Tradicional</h3>
                    <p className="mt-1 text-xs text-pink-100/75 sm:text-sm">
                      Recheado por dentro, sequinho por fora e macio por dentro.
                    </p>
                  </div>
                  <span className="price-badge rounded-xl px-3 py-1 text-sm font-extrabold whitespace-nowrap">
                    R$ 9,50 cada
                  </span>
                </div>

                <ul className="divide-y divide-pink-200/12">
                  {TRADICIONAL_ITEMS.map((item, idx) => {
                    const isAdded = recentlyAddedId === item.id;
                    const displayPrice = item.price + tradicionalExtrasTotal;
                    return (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <GlowingMenuThumb
                            src={item.image}
                            alt={item.name}
                            index={idx}
                            sizeClass="h-16 w-16 sm:h-20 sm:w-20"
                            onInspect={(src, title) => setZoomedPhoto({ src, title })}
                          />
                          <div className="min-w-0">
                            <h4 className="font-display text-sm font-bold text-white sm:text-base">{item.name}</h4>
                            <p className="mt-0.5 text-xs leading-relaxed text-pink-100/75">
                              {item.description}
                            </p>
                            <p className="mt-0.5 text-[11px] font-semibold text-amber-300/90">
                              Inclui: {getSimpleName(tradicionalSimpleId)}
                              {tradicionalSpecialIds.length > 0
                                ? ` · +${tradicionalSpecialIds.length} adicional(is)`
                                : ''}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAddTradicionalChurro(item)}
                          className="price-badge inline-flex shrink-0 items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-transform hover:scale-105 whitespace-nowrap"
                        >
                          {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          {isAdded ? 'Ok' : formatBRL(displayPrice)}
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <ChurroToppingsPanel
                  simpleId={tradicionalSimpleId}
                  onSelectSimple={setTradicionalSimpleId}
                  specialIds={tradicionalSpecialIds}
                  onToggleSpecial={(id) => toggleInList(setTradicionalSpecialIds, id)}
                  headingPrefix="churro tradicional"
                  compact
                />
              </div>

              <div className="glass-panel rounded-3xl p-6 lg:col-span-6">
                <div className="mb-4 flex items-baseline justify-between gap-2 border-b border-pink-200/15 pb-3">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      🍯 Recheios Extras <span className="text-base font-semibold text-amber-300">(Potinho 30g)</span>
                    </h3>
                    <p className="mt-1 text-xs text-pink-100/75 sm:text-sm">
                      Potinhos individuais para turbinar seu pedido.
                    </p>
                  </div>
                </div>

                <ul className="divide-y divide-pink-200/12">
                  {RECHEIOS_EXTRAS.map((item) => {
                    const isAdded = recentlyAddedId === item.id;
                    return (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-1"
                      >
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-white">{item.name.replace(' (Potinho 30g)', '')}</h4>
                          <p className="mt-0.5 text-xs text-pink-100/75">{item.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            triggerAddedFeedback(item.id, {
                              id: item.id,
                              name: item.name,
                              unitPrice: item.price,
                            })
                          }
                          className="price-badge inline-flex shrink-0 items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-transform hover:scale-105 whitespace-nowrap"
                        >
                          {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          {isAdded ? 'Ok' : formatBRL(item.price)}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}

          {/* BLOCO 4: Menu de Cookies (Lista Sem Imagem) */}
          {showBlock('cookies') && (
            <div className="glass-panel-glow rounded-3xl p-6 sm:p-8">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-b border-pink-200/15 pb-3">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    🍪 Menu de Cookies Artesanais
                  </h3>
                  <p className="mt-1 text-xs text-pink-100/75 sm:text-sm">
                    Cookies frescos produzidos artesanalmente, incluindo nosso Cookie Tone sob encomenda.
                  </p>
                </div>
                <span className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                  Unidades Limitadas
                </span>
              </div>

              <ul className="divide-y divide-pink-200/12">
                {COOKIES_ITEMS.map((cookie, idx) => {
                  const isAdded = recentlyAddedId === cookie.id;
                  return (
                    <li
                      key={cookie.id}
                      className="flex flex-col justify-between gap-3 py-4 first:pt-1 last:pb-1 sm:flex-row sm:items-center"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <GlowingMenuThumb
                          src={cookie.image}
                          video={cookie.video}
                          alt={cookie.name}
                          index={idx}
                          onInspect={(src, title) => setZoomedPhoto({ src, title })}
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h4 className="font-display text-base font-bold text-white sm:text-lg">
                              {cookie.name}
                            </h4>
                            {cookie.highlightTag && (
                              <span className="text-[11px] font-extrabold tracking-wider text-amber-300 uppercase">
                                · {cookie.highlightTag}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-pink-100/80 sm:text-sm">
                            {cookie.description}
                          </p>
                        </div>
                      </div>
                      {cookie.price > 0 ? (
                        <button
                          type="button"
                          onClick={() =>
                            triggerAddedFeedback(cookie.id, {
                              id: cookie.id,
                              name: cookie.name,
                              unitPrice: cookie.price,
                            })
                          }
                          className="price-badge inline-flex shrink-0 items-center justify-center gap-1 rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-transform hover:scale-105 whitespace-nowrap"
                        >
                          {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          {isAdded ? 'Adicionado' : formatBRL(cookie.price)}
                        </button>
                      ) : (
                        <a
                          href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
                            `Olá! Gostaria de saber o valor e pedir: ${cookie.name}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-extrabold text-[#112A1A] shadow-[0_4px_16px_rgba(37,211,102,0.35)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Consultar no WhatsApp
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* BLOCO 5: Porções e Pastéis (Categoria corrigida para Porções, Lista Sem Imagem) */}
          {showBlock('porcoes') && (
            <div className="glass-panel-glow rounded-3xl p-6 sm:p-8">
              <div className="mb-6 border-b border-pink-200/15 pb-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
                  <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                  Fritos na Hora
                </div>
                <h3 className="font-display mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
                  🥟 Porções &amp; Pastéis Artesanais
                </h3>
                <p className="mt-1 text-xs text-pink-100/80 sm:text-sm">
                  Porções com coxinha de frango, coxinha de costela, bolinha de queijo e croquete de pizza, além de pastéis crocantes em 9 sabores.
                </p>
              </div>

              <div className="mb-6">
                <h4 className="font-display mb-3 text-base font-bold text-amber-300 uppercase tracking-wide">
                  Porções
                </h4>
                <ul className="divide-y divide-pink-200/12 rounded-2xl border border-amber-300/25 bg-[#2A0927]/60 px-4">
                  {PORCOES_ITEMS.map((porcao, idx) => {
                    const isAdded = recentlyAddedId === porcao.id;
                    return (
                      <li
                        key={porcao.id}
                        className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <GlowingMenuThumb
                            src={porcao.image}
                            alt={porcao.name}
                            index={idx}
                            sizeClass="h-16 w-16 sm:h-20 sm:w-20"
                            onInspect={(src, title) => setZoomedPhoto({ src, title })}
                          />
                          <div className="min-w-0">
                            <h5 className="font-display text-base font-bold text-white">{porcao.name}</h5>
                            <p className="mt-0.5 text-xs text-pink-100/80">{porcao.description}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            triggerAddedFeedback(porcao.id, {
                              id: porcao.id,
                              name: porcao.name,
                              unitPrice: porcao.price,
                            })
                          }
                          className="price-badge inline-flex shrink-0 items-center justify-center gap-1 rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-transform hover:scale-105 whitespace-nowrap"
                        >
                          {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          {isAdded ? 'Adicionado' : formatBRL(porcao.price)}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h4 className="font-display mb-3 text-base font-bold text-white">
                  Sabores de Pastéis (9 Opções)
                </h4>
                <ul className="divide-y divide-pink-200/12 rounded-2xl border border-pink-200/15 bg-white/5 px-4">
                  {PASTEIS_ITEMS.map((pastel) => {
                    const isAdded = recentlyAddedId === pastel.id;
                    return (
                      <li
                        key={pastel.id}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <div className="min-w-0">
                          <h5 className="text-sm font-bold text-white">{pastel.name}</h5>
                          <p className="mt-0.5 text-xs text-pink-100/75">{pastel.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            triggerAddedFeedback(pastel.id, {
                              id: pastel.id,
                              name: pastel.name,
                              unitPrice: pastel.price,
                            })
                          }
                          className="price-badge inline-flex shrink-0 items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-transform hover:scale-105 whitespace-nowrap"
                        >
                          {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          {isAdded ? 'Ok' : formatBRL(pastel.price)}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}

          {/* BLOCO 6: Bebidas (Lista Sem Imagem) */}
          {showBlock('bebidas') && (
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-b border-pink-200/15 pb-3">
                <div className="flex items-center gap-2.5">
                  <CupSoda className="h-6 w-6 text-pink-400" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">🥤 Bebidas Geladas</h3>
                    <p className="text-xs text-pink-100/75 sm:text-sm">
                      Para acompanhar seus churros, cookies, pastéis e porções.
                    </p>
                  </div>
                </div>
              </div>

              <ul className="divide-y divide-pink-200/12">
                {BEBIDAS_ITEMS.map((bebida) => {
                  const isAdded = recentlyAddedId === bebida.id;
                  return (
                    <li
                      key={bebida.id}
                      className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
                    >
                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-white">{bebida.name}</h4>
                        <p className="mt-0.5 text-xs text-pink-100/75">{bebida.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          triggerAddedFeedback(bebida.id, {
                            id: bebida.id,
                            name: bebida.name,
                            unitPrice: bebida.price,
                          })
                        }
                        className="price-badge inline-flex shrink-0 items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-transform hover:scale-105 whitespace-nowrap"
                      >
                        {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        {isAdded ? 'Ok' : formatBRL(bebida.price)}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Bloco de Opções Extras & Personalização do Pedido */}
          <div className="glass-panel rounded-3xl p-5 sm:p-6">
            <h4 className="font-display text-lg font-bold text-white">
              Personalização &amp; Opções Extras do Pedido
            </h4>
            <p className="mt-1 text-xs text-pink-100/80 sm:text-sm">
              Marque os acompanhamentos gratuitos e adicione detalhes de recheio, complementos ou adicionais que serão enviados junto no seu WhatsApp.
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {(
                [
                  { key: 'ketchup', label: 'Ketchup' },
                  { key: 'maionese', label: 'Maionese' },
                  { key: 'guardanapos', label: 'Guardanapos' },
                ] as const
              ).map((extra) => {
                const active = orderExtras[extra.key];
                return (
                  <button
                    key={extra.key}
                    type="button"
                    onClick={() => {
                      playGameToggle(!active);
                      onUpdateExtras((prev) => ({ ...prev, [extra.key]: !prev[extra.key] }));
                    }}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                      active
                        ? 'border-amber-300 bg-amber-400/20 text-amber-200'
                        : 'border-pink-200/20 bg-white/5 text-pink-100/80 hover:bg-white/10'
                    }`}
                  >
                    <Check
                      className={`h-4 w-4 ${active ? 'opacity-100 text-amber-300' : 'opacity-30'}`}
                      aria-hidden="true"
                    />
                    {extra.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <label
                htmlFor="menu-order-notes"
                className="mb-1.5 block text-xs font-semibold text-pink-100/85"
              >
                Observações de recheios, complementos ou adicionais:
              </label>
              <input
                id="menu-order-notes"
                type="text"
                value={orderExtras.notes}
                onChange={(e) =>
                  onUpdateExtras((prev) => ({ ...prev, notes: e.target.value }))
                }
                placeholder="Ex: Churro sem canela, potinho extra à parte, mais cobertura..."
                className="w-full rounded-xl border border-pink-200/20 bg-[#2A0927]/75 px-3.5 py-2.5 text-sm text-white placeholder:text-pink-200/45 focus:border-pink-400 focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Modal leve de ampliação ao tocar em qualquer miniatura do cardápio */}
      {zoomedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedPhoto.title}
          onClick={() => setZoomedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-glow relative w-full max-w-md overflow-hidden rounded-3xl p-3"
          >
            <button
              type="button"
              onClick={() => setZoomedPhoto(null)}
              aria-label="Fechar foto ampliada"
              className="absolute top-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-pink-600 transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#2A0927]">
              <img
                src={zoomedPhoto.src}
                alt={zoomedPhoto.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-display mt-3 pb-1 text-center text-base font-bold text-white">
              {zoomedPhoto.title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
