import React, { useState } from 'react';
import { MessageCircle, ShoppingBag, Volume2, VolumeX } from 'lucide-react';
import { ASSETS, STORE_INFO, formatBRL } from '../data/menuData';
import { getGameSoundMuted, playGameCoin, playGameToggle, setGameSoundMuted } from '../utils/gameSfx';

interface NavbarAndFloatingProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
}

const TICKER_TEXT =
  'Consumo em loja: Seg a Dom 12h–22h (Quartas fechado) · Delivery e Retirada: Seg–Qui 12h–23h, Sex–Dom até 00h (Quartas fechado) · R. Francisco Derosso, 5865 · WhatsApp (41) 98428-5246 · Cookie Tone sob encomenda';

export const NavbarAndFloating: React.FC<NavbarAndFloatingProps> = ({
  cartCount,
  cartTotal,
  onOpenCart,
}) => {
  const [headerLogoError, setHeaderLogoError] = useState(false);
  const [soundMuted, setSoundMutedState] = useState(() => getGameSoundMuted());

  const handleToggleSound = () => {
    const next = !soundMuted;
    setGameSoundMuted(next);
    setSoundMutedState(next);
    if (!next) {
      playGameToggle(true);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-pink-200/15 bg-[#2A0927]/90 backdrop-blur-xl">
        {/* Faixa Informativa Correndo no Topo */}
        <div className="overflow-hidden border-b border-pink-200/15 bg-gradient-to-r from-[#3E1D12]/95 via-[#E91E63]/30 to-[#3E1D12]/95 py-1.5 text-[11px] font-semibold text-pink-50 sm:text-xs">
          <div className="animate-top-ticker">
            <span className="px-6 whitespace-nowrap">{TICKER_TEXT}</span>
            <span className="px-6 whitespace-nowrap" aria-hidden="true">
              {TICKER_TEXT}
            </span>
            <span className="px-6 whitespace-nowrap" aria-hidden="true">
              {TICKER_TEXT}
            </span>
          </div>
        </div>

        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6">
          <a
            href="#inicio"
            className="font-display inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-pink-50 whitespace-nowrap shrink-0 hover:text-amber-300 transition-colors sm:text-xl"
          >
            {!headerLogoError && (
              <img
                src={ASSETS.logoEmblem}
                alt="Casa dos Churros"
                referrerPolicy="no-referrer"
                onError={() => setHeaderLogoError(true)}
                className="h-8 w-8 rounded-full border border-pink-400/75 object-cover shrink-0 sm:h-9 sm:w-9"
              />
            )}
            <span>Casa dos Churros</span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-pink-100/85"
          >
            <a
              href="#cookie-tone"
              className="whitespace-nowrap shrink-0 hover:text-amber-300 transition-colors"
            >
              Cookie Tone
            </a>
            <a
              href="#cardapio"
              className="whitespace-nowrap shrink-0 hover:text-amber-300 transition-colors"
            >
              Cardápio
            </a>
            <a
              href="#ifood"
              className="whitespace-nowrap shrink-0 hover:text-amber-300 transition-colors"
            >
              iFood
            </a>
            <a
              href="#avaliacoes"
              className="whitespace-nowrap shrink-0 hover:text-amber-300 transition-colors"
            >
              Avaliações
            </a>
            <a
              href="#localizacao"
              className="whitespace-nowrap shrink-0 hover:text-amber-300 transition-colors"
            >
              Localização
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={STORE_INFO.ifoodUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playGameCoin()}
              className="ifood-glow-btn animate-ifood-pulse inline-flex items-center justify-center rounded-xl px-3.5 py-2 text-xs font-extrabold tracking-wide text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              PEDIR AGORA NO iFOOD
            </a>
          </div>
        </div>
      </header>

      {/* Balão Flutuante de WhatsApp + Controle de Som Mini-Game no Canto Inferior Direito */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={soundMuted ? 'Ativar sons do site' : 'Silenciar sons do site'}
          title={soundMuted ? 'Ativar sons' : 'Silenciar sons'}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-pink-300/35 bg-[#2A0927]/90 text-amber-300 shadow-[0_8px_22px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-transform duration-150 hover:scale-105"
        >
          {soundMuted ? (
            <VolumeX className="h-4 w-4 text-pink-200/70" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4 text-amber-300" aria-hidden="true" />
          )}
        </button>

        <a
          href={STORE_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Qualquer dúvida chama no WhatsApp (41) 98428-5246"
          className="group flex items-center gap-2.5 rounded-full border border-emerald-300/45 bg-[#2A0927]/88 py-2 pl-3.5 pr-2 text-xs font-medium text-pink-50 shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(37,211,102,0.28)] backdrop-blur-xl transition-transform duration-150 hover:-translate-y-0.5 sm:py-2 sm:pl-4 sm:pr-2.5"
        >
          <span className="hidden sm:inline whitespace-nowrap text-pink-50/95">
            Qualquer dúvida chama no WhatsApp
          </span>
          <span className="sm:hidden whitespace-nowrap text-pink-50/95">WhatsApp</span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-[#112A1A] shadow-[0_0_16px_rgba(37,211,102,0.55)] transition-transform duration-150 group-hover:scale-105">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </span>
        </a>
      </div>

      {/* Botão Flutuante de Sacola (exibido apenas quando há itens adicionados) */}
      {cartCount > 0 && (
        <div className="fixed bottom-4 left-4 z-40">
          <button
            type="button"
            onClick={() => {
              playGameToggle(true);
              onOpenCart();
            }}
            className="glass-panel-glow flex items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-semibold text-pink-50 transition-transform duration-150 hover:-translate-y-0.5 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">
              Pedido ({cartCount}) · <span className="tabular-nums text-amber-300">{formatBRL(cartTotal)}</span>
            </span>
          </button>
        </div>
      )}
    </>
  );
};
