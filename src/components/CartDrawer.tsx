import React, { useState } from 'react';
import { Check, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_INFO, formatBRL } from '../data/menuData';
import type { OrderExtras } from './MenuSection';
import { playGameToggle } from '../utils/gameSfx';

export interface CartItem {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  details?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  orderExtras: OrderExtras;
  onUpdateExtras: (updater: (prev: OrderExtras) => OrderExtras) => void;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  orderExtras,
  onUpdateExtras,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<'Entrega' | 'Retirada no balcão'>('Entrega');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);

  const buildWhatsappOrderLink = () => {
    const selectedSaches = [
      ...(orderExtras.ketchup ? ['Ketchup'] : []),
      ...(orderExtras.maionese ? ['Maionese'] : []),
      ...(orderExtras.guardanapos ? ['Guardanapos'] : []),
    ];

    const lines = [
      `Olá, *Casa dos Churros*! Gostaria de fazer um pedido:`,
      ``,
      ...items.map(
        (it) =>
          `• ${it.quantity}x ${it.name}${it.details ? ` (${it.details})` : ''} — ${formatBRL(
            it.unitPrice * it.quantity
          )}`
      ),
      ``,
      `*Total estimado:* ${formatBRL(subtotal)}`,
      `*Modalidade:* ${deliveryMode}`,
      `*Acompanhamentos extras:* ${
        selectedSaches.length > 0 ? selectedSaches.join(', ') : 'Nenhum selecionado'
      }`,
      ...(orderExtras.notes.trim()
        ? [`*Personalização / Observações:* ${orderExtras.notes.trim()}`]
        : []),
      ...(customerName.trim() ? [`*Nome:* ${customerName.trim()}`] : []),
    ];
    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Seu Pedido na Casa dos Churros"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-pink-200/20 bg-[#2A0927]/95 text-pink-50 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-pink-200/15 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-amber-300" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-white">Seu Pedido</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-pink-200/15 text-pink-100 hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-3 h-10 w-10 text-pink-300/60" aria-hidden="true" />
              <p className="font-display text-lg font-bold text-white">Sua sacola está vazia</p>
              <p className="mt-1 text-sm text-pink-100/75">
                Adicione churros, cookies, porções ou bebidas do cardápio para enviar seu pedido pelo WhatsApp.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-pink-200/15 bg-white/5 p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-white">{item.name}</h3>
                      {item.details && (
                        <p className="mt-0.5 text-xs text-pink-100/75">{item.details}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remover ${item.name}`}
                      className="rounded-lg p-1.5 text-pink-200/60 hover:bg-white/10 hover:text-pink-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 rounded-xl border border-pink-200/15 bg-[#2A0927]/80 p-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Diminuir quantidade de ${item.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-pink-100 hover:bg-white/10"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="tabular-nums min-w-5 text-center text-xs font-bold text-white">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Aumentar quantidade de ${item.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-pink-100 hover:bg-white/10"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="tabular-nums text-sm font-extrabold text-amber-300">
                      {formatBRL(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}

              {/* Opções Extras: Ketchup, Maionese, Guardanapos & Personalização */}
              <div className="mt-4 space-y-3 rounded-2xl border border-pink-200/15 bg-white/5 p-3.5">
                <span className="block text-xs font-bold tracking-wider text-amber-300 uppercase">
                  Acompanhamentos &amp; Extras
                </span>
                <div className="flex flex-wrap gap-2">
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
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-amber-300 bg-amber-400/20 text-amber-200'
                            : 'border-pink-200/20 bg-[#2A0927]/70 text-pink-100/80 hover:bg-white/10'
                        }`}
                      >
                        <Check
                          className={`h-3.5 w-3.5 ${active ? 'opacity-100 text-amber-300' : 'opacity-30'}`}
                          aria-hidden="true"
                        />
                        {extra.label}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label
                    htmlFor="drawer-order-notes"
                    className="mb-1 block text-xs font-semibold text-pink-100/85"
                  >
                    Recheios, complementos ou observações extras
                  </label>
                  <input
                    id="drawer-order-notes"
                    type="text"
                    value={orderExtras.notes}
                    onChange={(e) =>
                      onUpdateExtras((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder="Ex: Sem canela, extra de doce de leite..."
                    className="w-full rounded-xl border border-pink-200/20 bg-[#2A0927]/80 px-3 py-2 text-xs text-white placeholder:text-pink-200/45 focus:border-pink-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 space-y-3 border-t border-pink-200/15 pt-4">
                <div>
                  <label
                    htmlFor="order-customer-name"
                    className="mb-1 block text-xs font-semibold text-pink-100/85"
                  >
                    Seu nome (opcional)
                  </label>
                  <input
                    id="order-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex: Ana Paula"
                    className="w-full rounded-xl border border-pink-200/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-pink-200/45 focus:border-pink-400 focus:outline-none"
                  />
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-semibold text-pink-100/85">
                    Como prefere receber?
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Entrega', 'Retirada no balcão'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setDeliveryMode(mode)}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          deliveryMode === mode
                            ? 'border-pink-400 bg-pink-500/25 text-white'
                            : 'border-pink-200/15 bg-white/5 text-pink-100/80 hover:bg-white/10'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-pink-200/15 bg-[#240721] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-pink-100/80">Total estimado</span>
              <span className="font-display tabular-nums text-2xl font-extrabold text-amber-300">
                {formatBRL(subtotal)}
              </span>
            </div>

            <a
              href={buildWhatsappOrderLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-extrabold text-[#112A1A] shadow-[0_6px_22px_rgba(37,211,102,0.4)] transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enviar Pedido no WhatsApp
            </a>

            <div className="flex items-center justify-between gap-3 pt-1">
              <a
                href={STORE_INFO.ifoodUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-pink-300 hover:text-white underline underline-offset-4"
              >
                Ou pedir pelo iFood
              </a>
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs font-medium text-pink-200/70 hover:text-white"
              >
                Limpar sacola
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
