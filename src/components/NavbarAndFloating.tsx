import React, { useState } from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { ASSETS, STORE_INFO, formatBRL } from '../data/menuData';

interface NavbarAndFloatingProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
}

export const NavbarAndFloating: React.FC<NavbarAndFloatingProps> = ({
  cartCount,
  cartTotal,
  onOpenCart,
}) => {
  const [headerLogoError, setHeaderLogoError] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-pink-200/15 bg-[#2A0927]/90 backdrop-blur-xl">
        {/* Faixa Informativa no Cabeçalho */}
        <div className="border-b border-pink-200/10 bg-gradient-to-r from-[#3E1D12]/90 via-[#E91E63]/25 to-[#3E1D12]/90 px-4 py-1 text-center text-[11px] font-medium text-pink-50/95 sm:text-xs">
          <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 overflow-hidden whitespace-nowrap">
            <span className="truncate">
              Seg, Ter e Qui 11h30–23h · Sáb e Dom 11h30–00h · R. Francisco Derosso, 5865 · WhatsApp{' '}
              {STORE_INFO.phoneDisplay}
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
              href="#duvidas"
              className="whitespace-nowrap shrink-0 hover:text-amber-300 transition-colors"
            >
              Dúvidas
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
              className="ifood-glow-btn animate-ifood-pulse inline-flex items-center justify-center rounded-xl px-3.5 py-2 text-xs font-extrabold tracking-wide text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              PEDIR AGORA NO iFOOD
            </a>
          </div>
        </div>
      </header>

      {/* Balão Flutuante de WhatsApp no Canto Inferior Direito */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5">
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
            onClick={onOpenCart}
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
