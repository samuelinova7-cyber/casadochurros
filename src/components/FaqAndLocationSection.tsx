import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  Clock,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Video,
  Map as MapIcon,
} from 'lucide-react';
import { ASSETS, FAQ_ITEMS, STORE_INFO, VIDEOS } from '../data/menuData';
import { playGameToggle } from '../utils/gameSfx';

const HOURS_SCHEDULE = [
  { days: 'Consumo em loja (Seg a Dom)', hours: '12h00 às 22h00', open: true },
  { days: 'Delivery e retirada (Seg a Qui)', hours: '12h00 às 23h00', open: true },
  { days: 'Delivery e retirada (Sex, Sáb e Dom)', hours: '12h00 às 00h00', open: true },
  { days: 'Quartas-feiras', hours: 'Fechado', open: false },
];

export const FaqAndLocationSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [showMinimap, setShowMinimap] = useState(false);
  const [locationVideoError, setLocationVideoError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const toggleFaq = (id: string) => {
    const opening = openFaqId !== id;
    playGameToggle(opening);
    setOpenFaqId(opening ? id : '');
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STORE_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <>
      {/* 6. Seção de Perguntas e Respostas (FAQ Interativo) */}
      <section id="duvidas" className="relative z-10 mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
            Tire suas dúvidas
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl transition-all duration-200 ${
                  isOpen ? 'glass-panel-glow' : 'glass-panel hover:border-pink-300/35'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-base font-bold text-white sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-amber-300 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`panel-${faq.id}`}
                    className="border-t border-pink-200/12 px-5 pt-3 pb-5 text-sm leading-relaxed text-pink-100/85 sm:px-6 sm:text-base"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Localização, Minimapa & Rodapé */}
      <section id="localizacao" className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Bloco de Endereço e Horários */}
          <div className="glass-panel-glow flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                Visite ou peça retirada
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-extrabold text-white sm:text-3xl">
                Onde Estamos
              </h2>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-pink-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-white">{STORE_INFO.address}</p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Endereço copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copiar endereço
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                  <a
                    href={STORE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums text-sm font-bold text-white hover:text-emerald-300"
                  >
                    WhatsApp: {STORE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Tabela Resumida de Horários */}
              <div className="mt-6 rounded-2xl border border-pink-200/15 bg-[#2A0927]/75 p-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  Horários de Funcionamento
                </div>
                <dl className="space-y-2 text-xs sm:text-sm">
                  {HOURS_SCHEDULE.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between gap-2 border-b border-pink-200/10 pb-2 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-pink-100/85">{row.days}</dt>
                      <dd
                        className={`tabular-nums font-bold ${
                          row.open ? 'text-white' : 'text-pink-300/75'
                        }`}
                      >
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <p className="mt-5 text-xs text-pink-100/75">
              Espaço acolhedor, liderado por mulheres, amigável ao público LGBTQ+ e pet friendly (amigável a cães).
            </p>
          </div>

          {/* Seção do Mapa & Vídeo Localizando a Casa dos Churros */}
          <div className="glass-panel-glow flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Localização · Alto Boqueirão
                </h3>
                <p className="text-xs text-pink-100/75">
                  R. Francisco Derosso, 5865 — Curitiba, PR
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowMinimap((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-pink-200/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/15 whitespace-nowrap"
              >
                {showMinimap ? (
                  <>
                    <Video className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    Ver Vídeo da Localização
                  </>
                ) : (
                  <>
                    <MapIcon className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    Ver Minimapa das Ruas
                  </>
                )}
              </button>
            </div>

            <div className="relative aspect-video w-full flex-1 overflow-hidden rounded-2xl border border-pink-300/25 bg-[#230621]">
              {!showMinimap && !locationVideoError ? (
                <video
                  src={VIDEOS.locationMap}
                  autoPlay
                  loop
                  muted
                  playsInline
                  onError={() => setLocationVideoError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="relative h-full w-full">
                  <svg
                    viewBox="0 0 800 420"
                    className="h-full w-full object-cover"
                    role="img"
                    aria-label="Mapa estilizado da região do Alto Boqueirão destacando R. Francisco Derosso 5865"
                  >
                    <rect width="800" height="420" fill="#230621" />
                    <g fill="#320D30" stroke="#4D194A" strokeWidth="1.5">
                      <rect x="40" y="30" width="170" height="110" rx="14" />
                      <rect x="240" y="30" width="180" height="110" rx="14" />
                      <rect x="450" y="30" width="170" height="110" rx="14" />
                      <rect x="645" y="30" width="120" height="110" rx="14" />
                      <rect x="40" y="210" width="170" height="140" rx="14" />
                      <rect x="240" y="210" width="180" height="140" rx="14" />
                      <rect x="450" y="210" width="170" height="140" rx="14" />
                      <rect x="645" y="210" width="120" height="140" rx="14" />
                    </g>

                    <line x1="225" y1="0" x2="225" y2="420" stroke="#531F4E" strokeWidth="14" />
                    <line x1="435" y1="0" x2="435" y2="420" stroke="#531F4E" strokeWidth="14" />
                    <line x1="632" y1="0" x2="632" y2="420" stroke="#531F4E" strokeWidth="12" />

                    <path
                      d="M 0 175 Q 280 165 520 178 T 800 172"
                      fill="none"
                      stroke="#D48837"
                      strokeWidth="20"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 0 175 Q 280 165 520 178 T 800 172"
                      fill="none"
                      stroke="#FFB300"
                      strokeWidth="2.5"
                      strokeDasharray="10 10"
                    />

                    <text x="58" y="180" fill="#2A0927" fontSize="13" fontWeight="800">
                      R. FRANCISCO DEROSSO
                    </text>
                    <text x="520" y="181" fill="#2A0927" fontSize="12" fontWeight="800">
                      ALTO BOQUEIRÃO
                    </text>
                    <text
                      x="217"
                      y="108"
                      fill="#FCE4EC"
                      opacity="0.65"
                      fontSize="11"
                      fontWeight="600"
                      transform="rotate(-90 217 108)"
                    >
                      R. Eduardo Pinto da Rocha
                    </text>
                    <text
                      x="624"
                      y="320"
                      fill="#FCE4EC"
                      opacity="0.65"
                      fontSize="11"
                      fontWeight="600"
                      transform="rotate(-90 624 320)"
                    >
                      Dir. Parque Náutico
                    </text>
                  </svg>

                  <div className="absolute top-[41%] left-[52%] -translate-x-1/2 -translate-y-1/2">
                    <div className="flex flex-col items-center">
                      <div className="rounded-xl border border-pink-300/70 bg-[#2A0927]/95 px-3 py-1.5 text-center shadow-[0_0_24px_rgba(233,30,99,0.75)] backdrop-blur-md">
                        <p className="font-display text-xs font-extrabold text-white whitespace-nowrap">
                          Casa dos Churros
                        </p>
                        <p className="text-[11px] font-semibold text-amber-300 whitespace-nowrap">
                          Nº 5865
                        </p>
                      </div>
                      <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#E91E63] shadow-[0_0_20px_#FF2E7E]">
                        <MapPin className="h-4 w-4 text-white" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#E91E63] via-[#FF2E7E] to-[#D48837] px-6 py-4 text-sm font-extrabold text-white shadow-[0_8px_28px_rgba(233,30,99,0.5)] transition-transform duration-150 hover:-translate-y-0.5 sm:text-base"
            >
              <Navigation className="h-5 w-5 shrink-0" aria-hidden="true" />
              Como Chegar (Abrir no GPS / Google Maps)
            </a>
          </div>
        </div>
      </section>

      {/* Rodapé com a Logo Oficial */}
      <footer className="relative z-10 border-t border-pink-200/15 bg-[#1E051C]/90 pt-10 pb-20 sm:pb-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="flex items-center gap-3.5">
            <div className="animate-logo-aura h-14 w-14 overflow-hidden rounded-full border-2 border-pink-400/75 bg-[#3B1136] shrink-0">
              {!logoError ? (
                <img
                  src={ASSETS.logoEmblem}
                  alt="Logo Casa dos Churros"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-sm font-bold text-white">
                  CC
                </div>
              )}
            </div>
            <div>
              <p className="font-display text-base font-extrabold text-white">
                {STORE_INFO.name} — {STORE_INFO.subtitle}
              </p>
              <p className="text-xs text-pink-100/75">{STORE_INFO.shortAddress}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-pink-100/85">
            <a
              href={STORE_INFO.ifoodUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              iFood
            </a>
            <a
              href={STORE_INFO.ninetyNineFoodUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              99Food
            </a>
            <a
              href="#cookie-tone"
              className="hover:text-amber-300 transition-colors"
            >
              Cookie Tone
            </a>
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-pink-300 transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              Instagram
            </a>
            <a
              href={STORE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-6xl border-t border-pink-200/10 px-4 pt-5 text-center text-xs text-pink-200/60 sm:px-6">
          © {new Date().getFullYear()} Casa dos Churros — Doces &amp; Churros Artesanais. Todos os direitos reservados.
        </div>
      </footer>
    </>
  );
};
