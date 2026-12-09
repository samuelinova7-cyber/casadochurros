import React, { useMemo, useState } from 'react';
import { Check, CupSoda, Plus, Sparkles, UtensilsCrossed } from 'lucide-react';
import {
  ASSETS,
  BEBIDAS_ITEMS,
  ESPECIAIS_ITEMS,
  GOURMET_BASE_PRICE,
  GOURMET_FLAVORS,
  GOURMET_SIMPLE_TOPPINGS,
  GOURMET_SPECIAL_TOPPINGS,
  MenuItem,
  PASTEIS_ITEMS,
  PORCOES_ITEMS,
  RECHEIOS_EXTRAS,
  TRADICIONAL_ITEMS,
  VIDEOS,
  formatBRL,
} from '../data/menuData';
import type { MenuFilterCategory } from './HeroSection';

export interface CartAddPayload {
  id: string;
  name: string;
  unitPrice: number;
  details?: string;
}

interface MenuSectionProps {
  activeCategory: MenuFilterCategory;
  onSelectCategory: (category: MenuFilterCategory) => void;
  onAddToCart: (item: CartAddPayload) => void;
}

const SECTION_BUTTONS: {
  id: MenuFilterCategory;
  emoji: string;
  label: string;
  subtitle: string;
}[] = [
  { id: 'especiais', emoji: '✨', label: 'Destaques & Especiais', subtitle: 'Banana Nevada, Copo & Bandejas' },
  { id: 'gourmet', emoji: '🍫', label: 'Churro Gourmet', subtitle: 'Monte com Nutella, Oreo & Kinder' },
  { id: 'tradicional', emoji: '🥖', label: 'Tradicional & Extras', subtitle: 'Clássicos + Potinhos 30g' },
  { id: 'salgados', emoji: '🥟', label: 'Salgados & Pastéis', subtitle: '9 sabores + Porções' },
  { id: 'bebidas', emoji: '🥤', label: 'Bebidas', subtitle: 'Refrigerantes, Sucos & Água' },
  { id: 'all', emoji: '📋', label: 'Ver Tudo', subtitle: 'Todas as seções abertas' },
];

const FoodImageWithFallback: React.FC<{
  src?: string;
  alt: string;
  className?: string;
}> = ({ src, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#3E1D12] via-[#3B1136] to-[#2A0927] p-4 text-center ${className}`}
      >
        <Sparkles className="mb-2 h-6 w-6 text-amber-300" aria-hidden="true" />
        <span className="text-xs font-medium text-pink-100/80">{alt}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
};

export const MenuSection: React.FC<MenuSectionProps> = ({
  activeCategory,
  onSelectCategory,
  onAddToCart,
}) => {
  const [menuVideoError, setMenuVideoError] = useState(false);
  const [bandejaFlavor, setBandejaFlavor] = useState('Doce de Leite Tradicional');

  // Interactive state for "Monte seu Churro Gourmet"
  const [selectedFlavorId, setSelectedFlavorId] = useState(GOURMET_FLAVORS[0].id);
  const [selectedSimpleId, setSelectedSimpleId] = useState(GOURMET_SIMPLE_TOPPINGS[0].id);
  const [selectedSpecialIds, setSelectedSpecialIds] = useState<string[]>([]);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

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

  const gourmetTotal = useMemo(() => {
    const specialsSum = selectedSpecialIds.reduce((sum, id) => {
      const found = GOURMET_SPECIAL_TOPPINGS.find((t) => t.id === id);
      return sum + (found ? found.extraPrice : 0);
    }, 0);
    return GOURMET_BASE_PRICE + selectedFlavor.extraPrice + specialsSum;
  }, [selectedFlavor, selectedSpecialIds]);

  const toggleSpecialTopping = (id: string) => {
    setSelectedSpecialIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const triggerAddedFeedback = (id: string, payload: CartAddPayload) => {
    onAddToCart(payload);
    setRecentlyAddedId(id);
    window.setTimeout(() => {
      setRecentlyAddedId((cur) => (cur === id ? null : cur));
    }, 1200);
  };

  const handleAddBandeja = (item: MenuItem) => {
    const flavorObj = item.flavors?.find((f) => f.name === bandejaFlavor);
    const total = item.price + (flavorObj?.extraPrice ?? 0);
    triggerAddedFeedback(item.id, {
      id: `${item.id}-${bandejaFlavor}`,
      name: item.name,
      unitPrice: total,
      details: `Recheio: ${bandejaFlavor}`,
    });
  };

  const handleAddCustomGourmet = () => {
    const specialNames = selectedSpecialIds
      .map((id) => GOURMET_SPECIAL_TOPPINGS.find((t) => t.id === id)?.name)
      .filter(Boolean);
    const detailsParts = [
      `Recheio: ${selectedFlavor.name}`,
      `Confeito simples: ${selectedSimple.name}`,
      ...(specialNames.length > 0 ? [`Adicionais: ${specialNames.join(', ')}`] : []),
    ];
    triggerAddedFeedback('custom-gourmet', {
      id: `gourmet-${selectedFlavor.id}-${selectedSimple.id}-${selectedSpecialIds.sort().join(',')}`,
      name: 'Churro Gourmet Personalizado',
      unitPrice: gourmetTotal,
      details: detailsParts.join(' · '),
    });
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
              Toque em qualquer seção abaixo para abrir as opções e valores. Você pode montar seu pedido e enviar direto para nosso WhatsApp ou pedir pelo iFood.
            </p>
          </div>
        </div>
      </div>

      {/* Botões de Seções do Cardápio com Emojis */}
      <div id="cardapio-opcoes" className="mb-10 scroll-mt-24">
        <p className="mb-3 text-xs font-bold tracking-wider text-pink-200/80 uppercase">
          Escolha uma categoria para ver as opções:
        </p>
        <div
          role="tablist"
          aria-label="Seções do cardápio"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {SECTION_BUTTONS.map((btn) => {
            const active = activeCategory === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(btn.id)}
                className={`group flex flex-col items-start justify-between rounded-2xl border p-3.5 text-left transition-all duration-150 ${
                  active
                    ? 'border-pink-400 bg-gradient-to-br from-[#E91E63]/35 via-[#FF2E7E]/25 to-[#D48837]/25 text-white shadow-[0_0_24px_rgba(233,30,99,0.4)] -translate-y-0.5'
                    : 'glass-panel text-pink-100/85 hover:border-pink-300/45 hover:text-white hover:-translate-y-0.5'
                }`}
              >
                <span className="text-2xl leading-none" aria-hidden="true">
                  {btn.emoji}
                </span>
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

      {/* Opções da Seção Selecionada */}
      <div className="space-y-14">
        {/* BLOCO 1: Destaques & Especiais da Casa */}
        {showBlock('especiais') && (
          <div id="destaques">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-pink-200/15 pb-3">
              <div>
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  ✨ Destaques &amp; Especiais da Casa
                </h3>
                <p className="mt-1 text-sm text-pink-100/75">
                  Criações autorais, copos recheados e bandejas perfeitas para compartilhar ou presentear.
                </p>
              </div>
              <span className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                5 opções exclusivas
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ESPECIAIS_ITEMS.map((item) => {
                const hasFlavors = Boolean(item.flavors && item.flavors.length > 0);
                const selectedFlavorExtra =
                  hasFlavors
                    ? item.flavors!.find((f) => f.name === bandejaFlavor)?.extraPrice ?? 0
                    : 0;
                const displayPrice = hasFlavors ? item.price + selectedFlavorExtra : item.price;
                const isAdded = recentlyAddedId === item.id;

                return (
                  <article
                    key={item.id}
                    className="glass-panel-glow group flex flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2A0927]">
                      <FoodImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A0927]/85 via-transparent to-transparent" />
                      <span className="price-badge absolute right-3 bottom-3 rounded-xl px-3 py-1 text-sm font-extrabold">
                        {hasFlavors && selectedFlavorExtra === 0
                          ? `A partir de ${formatBRL(displayPrice)}`
                          : formatBRL(displayPrice)}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      {item.highlightTag && (
                        <p className="mb-1 text-xs font-bold tracking-wider text-pink-400 uppercase">
                          {item.highlightTag}
                        </p>
                      )}
                      <h4 className="font-display text-lg font-bold text-white">{item.name}</h4>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-pink-100/80">
                        {item.description}
                      </p>

                      {hasFlavors && item.flavors && (
                        <div className="mt-4">
                          <label
                            htmlFor={`flavor-${item.id}`}
                            className="mb-1.5 block text-xs font-semibold text-amber-200"
                          >
                            Escolha o recheio (60g):
                          </label>
                          <select
                            id={`flavor-${item.id}`}
                            value={bandejaFlavor}
                            onChange={(e) => setBandejaFlavor(e.target.value)}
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

                      <button
                        type="button"
                        onClick={() =>
                          hasFlavors
                            ? handleAddBandeja(item)
                            : triggerAddedFeedback(item.id, {
                                id: item.id,
                                name: item.name,
                                unitPrice: item.price,
                              })
                        }
                        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-pink-300/35 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-all duration-150 hover:bg-gradient-to-r hover:from-[#E91E63] hover:to-[#FF2E7E] hover:border-transparent whitespace-nowrap"
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                            Adicionado ao Pedido
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4 text-amber-300" aria-hidden="true" />
                            Adicionar ao Pedido
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* BLOCO 2: Churro Gourmet (MAIS PEDIDO - Monte o Seu) */}
        {showBlock('gourmet') && (
          <div className="glass-panel-glow overflow-hidden rounded-3xl p-5 sm:p-8">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                    MAIS PEDIDO · A partir de {formatBRL(GOURMET_BASE_PRICE)}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
                    🍫 Churro Gourmet Personalizado
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-pink-100/85">
                    Churro artesanal com recheio caprichado, cobertura especial e confeitos à sua escolha.
                    Monte a sua combinação ao lado e veja o valor na hora.
                  </p>
                </div>

                <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-pink-200/20">
                  <FoodImageWithFallback
                    src={ASSETS.gourmetTradicional}
                    alt="Churro Gourmet Artesanal com confeitos especiais"
                    className="h-full w-full"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A0927]/80 via-transparent to-transparent" />
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-pink-50">
                      Total da sua montagem
                    </span>
                    <span className="price-badge rounded-xl px-3.5 py-1.5 text-base font-extrabold">
                      {formatBRL(gourmetTotal)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Configurador Interativo */}
              <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
                <div>
                  <h4 className="text-sm font-bold text-white">
                    1. Escolha o sabor do recheio e cobertura
                  </h4>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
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

                <div>
                  <h4 className="text-sm font-bold text-white">
                    2. Confeito Simples <span className="font-normal text-pink-200/75">(Incluso no valor)</span>
                  </h4>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {GOURMET_SIMPLE_TOPPINGS.map((top) => {
                      const active = selectedSimpleId === top.id;
                      return (
                        <button
                          key={top.id}
                          type="button"
                          onClick={() => setSelectedSimpleId(top.id)}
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

                <div>
                  <h4 className="text-sm font-bold text-white">
                    3. Confeitos Especiais <span className="font-normal text-pink-200/75">(Adicionais opcionais)</span>
                  </h4>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {GOURMET_SPECIAL_TOPPINGS.map((spec) => {
                      const active = selectedSpecialIds.includes(spec.id);
                      return (
                        <button
                          key={spec.id}
                          type="button"
                          onClick={() => toggleSpecialTopping(spec.id)}
                          className={`flex items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-all ${
                            active
                              ? 'border-amber-300 bg-amber-400/20 text-white'
                              : 'border-pink-200/15 bg-white/5 text-pink-100/80 hover:bg-white/10'
                          }`}
                        >
                          <span>{spec.name}</span>
                          <span className="tabular-nums text-amber-300">+{formatBRL(spec.extraPrice)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col items-stretch justify-between gap-3 border-t border-pink-200/15 pt-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs text-pink-100/75">Valor do seu Churro Gourmet</p>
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
          </div>
        )}

        {/* BLOCO 3: Churro Tradicional & Recheios Extras */}
        {showBlock('tradicional') && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="glass-panel rounded-3xl p-6 lg:col-span-6">
              <div className="mb-5 flex items-baseline justify-between gap-2 border-b border-pink-200/15 pb-3">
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

              <div className="space-y-3">
                {TRADICIONAL_ITEMS.map((item) => {
                  const isAdded = recentlyAddedId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-pink-200/12 bg-white/5 p-4 transition-colors hover:bg-white/10"
                    >
                      <div className="min-w-0">
                        <h4 className="font-display text-base font-bold text-white">{item.name}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-pink-100/75 sm:text-sm">
                          {item.description}
                        </p>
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
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-amber-300/45 bg-amber-400/15 px-3.5 py-2 text-xs font-bold text-amber-200 transition-colors hover:bg-amber-400 hover:text-[#2A0927] whitespace-nowrap"
                      >
                        {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        {isAdded ? 'Adicionado' : formatBRL(item.price)}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 lg:col-span-6">
              <div className="mb-5 flex items-baseline justify-between gap-2 border-b border-pink-200/15 pb-3">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    🍯 Recheios Extras <span className="text-base font-semibold text-amber-300">(Potinho 30g)</span>
                  </h3>
                  <p className="mt-1 text-xs text-pink-100/75 sm:text-sm">
                    Adicione potinhos extras para turbinar seu churro ou bandeja.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {RECHEIOS_EXTRAS.map((item) => {
                  const isAdded = recentlyAddedId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-pink-200/12 bg-white/5 p-4 transition-colors hover:bg-white/10"
                    >
                      <div>
                        <h4 className="text-sm font-bold text-white">{item.name.replace(' (Potinho 30g)', '')}</h4>
                        <p className="mt-1 text-xs text-pink-100/75">{item.description}</p>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="price-badge rounded-lg px-2.5 py-1 text-xs font-extrabold">
                          {formatBRL(item.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            triggerAddedFeedback(item.id, {
                              id: item.id,
                              name: item.name,
                              unitPrice: item.price,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-pink-300/35 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-pink-500 hover:border-pink-400 whitespace-nowrap"
                        >
                          {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          {isAdded ? 'Ok' : 'Adicionar'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* BLOCO 4: Salgados e Pastéis */}
        {showBlock('salgados') && (
          <div className="glass-panel-glow rounded-3xl p-6 sm:p-8">
            <div className="mb-7 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
                  <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                  Fritos na Hora
                </div>
                <h3 className="font-display mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
                  🥟 Salgados &amp; Pastéis Artesanais
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pink-100/80">
                  Massa crocante e sequinha preparada na hora, além de porções generosas de coxinha de frango,
                  coxinha de costela, bolinha de queijo e croquete de pizza.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PORCOES_ITEMS.map((porcao) => {
                    const isAdded = recentlyAddedId === porcao.id;
                    return (
                      <div
                        key={porcao.id}
                        className="flex flex-col justify-between rounded-2xl border border-amber-300/30 bg-[#2A0927]/75 p-4"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-display text-base font-bold text-white">{porcao.name}</h4>
                            <span className="price-badge rounded-lg px-2.5 py-1 text-xs font-extrabold whitespace-nowrap">
                              {formatBRL(porcao.price)}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-pink-100/80">
                            {porcao.description}
                          </p>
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
                          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#E91E63] whitespace-nowrap"
                        >
                          {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          {isAdded ? 'Adicionado' : 'Adicionar Porção'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-pink-200/20 lg:col-span-5">
                <FoodImageWithFallback
                  src={ASSETS.pasteisSalgados}
                  alt="Pastéis dourados e porção de salgados artesanais"
                  className="h-full w-full"
                />
              </div>
            </div>

            <div className="border-t border-pink-200/15 pt-6">
              <h4 className="font-display mb-4 text-lg font-bold text-white">
                Sabores de Pastéis (9 Opções)
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {PASTEIS_ITEMS.map((pastel) => {
                  const isAdded = recentlyAddedId === pastel.id;
                  return (
                    <div
                      key={pastel.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-pink-200/12 bg-white/5 p-3.5 transition-colors hover:bg-white/10"
                    >
                      <div className="min-w-0">
                        <h5 className="text-sm font-bold text-white truncate">{pastel.name}</h5>
                        <p className="mt-0.5 text-xs text-pink-100/75 line-clamp-1">{pastel.description}</p>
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
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* BLOCO 5: Bebidas */}
        {showBlock('bebidas') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-pink-200/15 pb-3">
              <div className="flex items-center gap-2.5">
                <CupSoda className="h-6 w-6 text-pink-400" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">🥤 Bebidas Geladas</h3>
                  <p className="text-xs text-pink-100/75 sm:text-sm">
                    Para acompanhar seus churros, pastéis e porções.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {BEBIDAS_ITEMS.map((bebida) => {
                const isAdded = recentlyAddedId === bebida.id;
                return (
                  <div
                    key={bebida.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-pink-200/12 bg-white/5 p-4 transition-colors hover:bg-white/10"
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
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
