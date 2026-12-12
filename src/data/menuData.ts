export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  priceLabel?: string;
  category: 'especiais' | 'gourmet' | 'tradicional' | 'recheios' | 'salgados' | 'bebidas';
  highlightTag?: string;
  image?: string;
  video?: string;
  flavors?: { name: string; extraPrice: number }[];
}

export interface GourmetOption {
  id: string;
  name: string;
  extraPrice: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  initials: string;
  date: string;
  rating: number;
  text: string;
  favoriteItem: string;
}

export interface ReelItem {
  id: string;
  title: string;
  caption: string;
  views: string;
  duration: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STORE_INFO = {
  name: 'Casa dos Churros',
  subtitle: 'Doces & Churros Artesanais',
  slogan: 'Crocantes por fora, macios por dentro!',
  address: 'R. Francisco Derosso, 5865 – Alto Boqueirão, Curitiba – PR, CEP 81770-263',
  shortAddress: 'R. Francisco Derosso, 5865 · Alto Boqueirão, Curitiba',
  phoneDisplay: '(41) 98428-5246',
  whatsappNumber: '5541984285246',
  whatsappUrl:
    'https://wa.me/5541984285246?text=Ol%C3%A1!%20Vim%20pelo%20card%C3%A1pio%20digital%20da%20Casa%20dos%20Churros%20e%20gostaria%20de%20fazer%20um%20pedido.',
  ifoodUrl:
    'https://www.ifood.com.br/delivery/curitiba-pr/casa-dos-churros-e-pasteis-alto-boqueirao/c305eddc-2f4f-4de5-94f2-94463a9c3f51?UTM_Medium=share',
  ninetyNineFoodUrl: 'https://oia.99app.com/dlp9/baAGEH?share_media=system',
  instaDeliveryUrl: 'https://instadelivery.com.br/',
  instagramMainHandle: '@casadoschurros.ctb',
  instagramSecondaryHandle: '@thechurros.oficial',
  instagramUrl: 'https://www.instagram.com/casadoschurros.ctb/',
  googleMapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=R.+Francisco+Derosso,+5865+-+Alto+Boqueir%C3%A3o,+Curitiba+-+PR,+81770-263',
  googleReviewsUrl: 'https://g.page/r/CYiqxkEUAGQrEAE/review',
  googleRating: '4,4',
};

export const ASSETS = {
  heroFantasia: '/src/assets/images/hero_churros_fantasia_1796502701300.jpg',
  bananaNevada: '/src/assets/images/churros_banana_nevada_1796502702023.jpg',
  copoBandeja: '/src/assets/images/churros_copo_bandeja_1796502702666.jpg',
  gourmetTradicional: '/src/assets/images/churros_gourmet_tradicional_1796502703578.jpg',
  pasteisSalgados: '/src/assets/images/pasteis_salgados_porcao_1796502704154.jpg',
  logoEmblem:
    'https://res.cloudinary.com/ojr5viii/image/upload/v1796777658/WhatsApp_Image_2026-12-08_at_9.27.29_PM.jpg',
};

export const VIDEOS = {
  heroAnime:
    'https://res.cloudinary.com/ojr5viii/video/upload/v1796777638/Anime_style_image_modification_3338977a.mp4',
  menuHighlight:
    'https://res.cloudinary.com/ojr5viii/video/upload/v1796777638/Highlight_menu_scroll_and_logo_de30dec9.mp4',
  ifoodHighlight:
    'https://res.cloudinary.com/ojr5viii/video/upload/v1796777639/Highlight_delivery_and_brand_vis__46b637ab.mp4',
  googleReview:
    'https://res.cloudinary.com/ojr5viii/video/upload/v1796777641/Avaliar_no_Google_4e8a60bd.mp4',
  locationMap:
    'https://res.cloudinary.com/ht6dpijm/video/upload/v1797089232/Animate_in_3D_0687ef20.mp4',
  cookieVideo:
    'https://res.cloudinary.com/ht6dpijm/video/upload/v1797088064/n%C3%A3o_mude_nada_no_cookie_e5d99f62.mp4',
};

export const COOKIE_TONE_ITEM = {
  id: 'cookie-tone',
  name: 'Cookie Tone Artesanal',
  description:
    'Cookie artesanal macio por dentro, casquinha dourada por fora e recheio cremoso irresistível. Produção exclusiva feita sob encomenda com unidades limitadas!',
  price: 16.5,
  badge: 'Feito sob encomenda · Unidades limitadas',
  whatsappOrderUrl:
    'https://wa.me/5541984285246?text=Ol%C3%A1!%20Gostaria%20de%20encomendar%20o%20Cookie%20Tone%20(feito%20sob%20encomenda%20-%20unidades%20limitadas)%20da%20Casa%20dos%20Churros!',
};

export const COOKIE_BANNER_IMAGES = [
  'https://res.cloudinary.com/ht6dpijm/image/upload/v1797088390/WhatsApp_Image_2026-12-10_at_7.29.28_PM.jpg',
  'https://res.cloudinary.com/ht6dpijm/image/upload/v1797088390/WhatsApp_Image_2026-12-10_at_7.32.36_PM.jpg',
  'https://res.cloudinary.com/ht6dpijm/image/upload/v1797088390/WhatsApp_Image_2026-12-10_at_7.37.08_PM.jpg',
  'https://res.cloudinary.com/ht6dpijm/image/upload/v1797088390/WhatsApp_Image_2026-12-10_at_7.41.03_PM.jpg',
];

export const ESPECIAIS_ITEMS: MenuItem[] = [
  {
    id: 'banana-nevada',
    name: 'Churros de Banana Nevada',
    description:
      'Doce de leite cremoso por dentro, cobertura generosa de chocolate branco e bananas levemente maçaricadas.',
    price: 17.5,
    category: 'especiais',
    highlightTag: 'SUCESSO',
    image: ASSETS.bananaNevada,
  },
  {
    id: 'churros-no-copo',
    name: 'Churros no Copo (500ml)',
    description:
      'Mini churros espanhóis super crocantes servidos no copo com 60g de recheio cremoso e confeito à sua escolha.',
    price: 23.0,
    category: 'especiais',
    image: ASSETS.copoBandeja,
  },
  {
    id: 'bandeja-espanhois',
    name: 'Bandeja de Churros Espanhóis',
    description:
      '10 unidades de massa fina e crocante acompanhadas de 60g de recheio à escolha (Doce de Leite, Chocolate ou especiais).',
    price: 25.0,
    priceLabel: 'A partir de R$ 25,00',
    category: 'especiais',
    image: ASSETS.copoBandeja,
    flavors: [
      { name: 'Doce de Leite Tradicional', extraPrice: 0 },
      { name: 'Chocolate', extraPrice: 0 },
      { name: 'Frutas Vermelhas', extraPrice: 2.0 },
      { name: 'Goiabada', extraPrice: 2.0 },
      { name: 'Nutella Original', extraPrice: 3.5 },
      { name: 'Chocolate Branco + Cookies', extraPrice: 3.5 },
    ],
  },
  {
    id: 'bandeja-coracao',
    name: 'Para Presentear – Bandeja Coração',
    description:
      'Bandeja em formato de coração com mini churros recheados, 60g de recheio cremoso e 30g de confeito especial.',
    price: 28.0,
    highlightTag: 'PRESENTE',
    category: 'especiais',
    image: ASSETS.copoBandeja,
  },
  {
    id: 'combo-familia',
    name: 'Combo Família (Kit 4 Unidades)',
    description:
      'Kit especial com 4 churros artesanais quentinhos e crocantes para dividir com a família ou amigos.',
    price: 35.0,
    category: 'especiais',
    image: ASSETS.gourmetTradicional,
  },
];

export const GOURMET_BASE_PRICE = 11.0;

export const GOURMET_FLAVORS: GourmetOption[] = [
  { id: 'doce-de-leite', name: 'Doce de Leite Tradicional', extraPrice: 0 },
  { id: 'chocolate', name: 'Chocolate', extraPrice: 0 },
  { id: 'frutas-vermelhas', name: 'Frutas Vermelhas', extraPrice: 2.0 },
  { id: 'goiabada', name: 'Goiabada', extraPrice: 2.0 },
  { id: 'nutella', name: 'Nutella Original', extraPrice: 3.5 },
  { id: 'choco-branco-cookies', name: 'Chocolate Branco + Cookies', extraPrice: 3.5 },
];

export const GOURMET_SIMPLE_TOPPINGS: GourmetOption[] = [
  { id: 'granulado-colorido', name: 'Granulado colorido', extraPrice: 0 },
  { id: 'granulado-misto', name: 'Granulado misto', extraPrice: 0 },
  { id: 'coco-ralado', name: 'Coco ralado', extraPrice: 0 },
  { id: 'chocoball', name: 'Chocoball', extraPrice: 0 },
];

export const GOURMET_SPECIAL_TOPPINGS: GourmetOption[] = [
  { id: 'mini-confete', name: 'Mini confete', extraPrice: 1.5 },
  { id: 'leite-em-po', name: 'Leite em pó', extraPrice: 1.5 },
  { id: 'amendoim', name: 'Amendoim', extraPrice: 1.5 },
  { id: 'cookies-granulados', name: 'Cookies granulados', extraPrice: 1.5 },
  { id: 'farofa-pacoca', name: 'Farofa de paçoca', extraPrice: 1.5 },
  { id: 'kit-kat', name: 'Kit Kat', extraPrice: 2.5 },
  { id: 'mini-oreo', name: 'Mini Oreo', extraPrice: 2.5 },
  { id: 'kinder-chocolate', name: 'Kinder Chocolate', extraPrice: 3.5 },
];

export const TRADICIONAL_ITEMS: MenuItem[] = [
  {
    id: 'churro-tradicional-doce-leite',
    name: 'Churro Tradicional — Doce de Leite',
    description: 'Recheado por dentro com doce de leite cremoso, sequinho por fora e macio por dentro.',
    price: 9.5,
    category: 'tradicional',
    image: ASSETS.gourmetTradicional,
  },
  {
    id: 'churro-tradicional-chocolate',
    name: 'Churro Tradicional — Chocolate',
    description: 'Massa artesanal passadinha no açúcar e canela com recheio intenso de chocolate.',
    price: 9.5,
    category: 'tradicional',
    image: ASSETS.gourmetTradicional,
  },
  {
    id: 'churro-tradicional-misto',
    name: 'Churro Tradicional — Misto',
    description: 'O equilíbrio clássico de doce de leite tradicional com chocolate cremoso por dentro.',
    price: 9.5,
    category: 'tradicional',
    image: ASSETS.gourmetTradicional,
  },
];

export const RECHEIOS_EXTRAS: MenuItem[] = [
  {
    id: 'potinho-nutella',
    name: 'Nutella Original (Potinho 30g)',
    description: 'Potinho extra de creme de avelã original para mergulhar cada mordida.',
    price: 5.0,
    category: 'recheios',
  },
  {
    id: 'potinho-branco-cookies',
    name: 'Chocolate Branco com Cookies (Potinho 30g)',
    description: 'Creme de chocolate branco aveludado com pedacinhos crocantes de cookies.',
    price: 4.0,
    category: 'recheios',
  },
  {
    id: 'potinho-doce-leite',
    name: 'Doce de Leite Tradicional (Potinho 30g)',
    description: 'Doce de leite encorpado no ponto perfeito para acompanhar churros.',
    price: 3.5,
    category: 'recheios',
  },
  {
    id: 'potinho-chocolate',
    name: 'Chocolate (Potinho 30g)',
    description: 'Cobertura cremosa de chocolate artesanal em potinho individual.',
    price: 3.5,
    category: 'recheios',
  },
  {
    id: 'potinho-frutas-vermelhas',
    name: 'Frutas Vermelhas (Potinho 30g)',
    description: 'Geleia cremosa artesanal de frutas vermelhas com toque agridoce.',
    price: 3.5,
    category: 'recheios',
  },
  {
    id: 'potinho-goiabada',
    name: 'Goiabada (Potinho 30g)',
    description: 'Goiabada cremosa tradicional para combinar com massa crocante.',
    price: 3.5,
    category: 'recheios',
  },
];

export const PASTEIS_ITEMS: MenuItem[] = [
  {
    id: 'pastel-frango',
    name: 'Pastel de Frango',
    description: 'Massa crocante frita na hora com recheio bem temperado de frango desfiado.',
    price: 11.0,
    category: 'salgados',
  },
  {
    id: 'pastel-queijo',
    name: 'Pastel de Queijo',
    description: 'Clássico pastel sequinho com queijo derretido em abundância.',
    price: 11.5,
    category: 'salgados',
  },
  {
    id: 'pastel-carne',
    name: 'Pastel de Carne',
    description: 'Carne moída refogada com tempero caseiro envolvida em massa sequinha.',
    price: 11.5,
    category: 'salgados',
  },
  {
    id: 'pastel-carne-queijo',
    name: 'Pastel de Carne com Queijo',
    description: 'Combinação campeã de carne temperada com queijo derretido.',
    price: 12.0,
    category: 'salgados',
  },
  {
    id: 'pastel-pizza',
    name: 'Pastel de Pizza',
    description: 'Queijo derretido, presunto, tomate e orégano na massa crocante.',
    price: 12.0,
    category: 'salgados',
  },
  {
    id: 'pastel-palmito',
    name: 'Pastel de Palmito',
    description: 'Recheio cremoso de palmito selecionado preparado artesanalmente.',
    price: 12.0,
    category: 'salgados',
  },
  {
    id: 'pastel-frango-queijo',
    name: 'Pastel de Frango com Queijo',
    description: 'Frango desfiado suculento combinado com queijo derretido.',
    price: 12.0,
    category: 'salgados',
  },
  {
    id: 'pastel-frango-palmito',
    name: 'Pastel de Frango com Palmito',
    description: 'Recheio duplo caprichado de frango desfiado com palmito cremoso.',
    price: 13.0,
    category: 'salgados',
  },
  {
    id: 'pastel-frango-catupiry',
    name: 'Pastel de Frango com Catupiry',
    description: 'Frango desfiado temperado com requeijão cremoso tipo Catupiry.',
    price: 13.0,
    category: 'salgados',
  },
];

export const PORCOES_ITEMS: MenuItem[] = [
  {
    id: 'porcao-individual',
    name: 'Porção Individual de Salgados',
    description:
      'Mix quentinho com coxinha de frango, coxinha de costela, bolinha de queijo e croquete de pizza.',
    price: 35.0,
    category: 'salgados',
    image: ASSETS.pasteisSalgados,
  },
  {
    id: 'porcao-familia',
    name: 'Porção Família de Salgados',
    description:
      'Porção generosa para compartilhar: coxinha de frango, coxinha de costela, bolinha de queijo e croquete de pizza.',
    price: 55.0,
    highlightTag: 'FAMÍLIA',
    category: 'salgados',
    image: ASSETS.pasteisSalgados,
  },
];

export const BEBIDAS_ITEMS: MenuItem[] = [
  {
    id: 'agua-mineral',
    name: 'Água Mineral (Garrafa 510ml)',
    description: 'Água mineral geladinha sem gás para acompanhar seu pedido.',
    price: 4.0,
    category: 'bebidas',
  },
  {
    id: 'coca-lata',
    name: 'Coca-Cola (Lata 350ml)',
    description: 'Refrigerante tradicional bem gelado em lata de 350ml.',
    price: 6.0,
    category: 'bebidas',
  },
  {
    id: 'coca-zero-lata',
    name: 'Coca-Cola Zero (Lata 350ml)',
    description: 'Coca-Cola sem açúcar bem gelada em lata de 350ml.',
    price: 6.0,
    category: 'bebidas',
  },
  {
    id: 'guarana-lata',
    name: 'Guaraná Antarctica (Lata 350ml)',
    description: 'O clássico sabor brasileiro gelado na lata de 350ml.',
    price: 6.0,
    category: 'bebidas',
  },
  {
    id: 'del-valle-lata',
    name: 'Del Valle (Lata 290ml)',
    description: 'Néctar de frutas gelado em lata de 290ml.',
    price: 8.5,
    category: 'bebidas',
  },
  {
    id: 'coca-2l',
    name: 'Coca-Cola 2L',
    description: 'Garrafa família de 2 litros para acompanhar combos e porções.',
    price: 19.0,
    category: 'bebidas',
  },
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Camila Ferreira',
    initials: 'CF',
    date: 'Há 2 semanas',
    rating: 5,
    favoriteItem: 'Churros de Banana Nevada',
    text: 'Simplesmente os melhores churros do Alto Boqueirão! Chegam super crocantes por fora e macios por dentro. O de Banana Nevada com chocolate branco maçaricado é viciante.',
  },
  {
    id: 'rev-2',
    author: 'Rodrigo Mendes',
    initials: 'RM',
    date: 'Há 1 mês',
    rating: 5,
    favoriteItem: 'Pastel de Frango com Catupiry',
    text: 'Além dos churros maravilhosos, o pastel é frito na hora e nada engordurado. Atendimento super acolhedor no balcão e entrega muito rápida pelo iFood.',
  },
  {
    id: 'rev-3',
    author: 'Juliana Oliveira',
    initials: 'JO',
    date: 'Há 3 semanas',
    rating: 5,
    favoriteItem: 'Bandeja Coração',
    text: 'Encomendei a Bandeja Coração para presentear e veio tudo impecável, caprichado nos confeitos e com potinho extra de Nutella. Recomendo de olhos fechados!',
  },
  {
    id: 'rev-4',
    author: 'Lucas Andrade',
    initials: 'LA',
    date: 'Há 1 mês',
    rating: 5,
    favoriteItem: 'Churro Gourmet + Porção de Salgados',
    text: 'Lugar muito gostoso para ir com a família, pet friendly e com ótimo atendimento. A porção de salgados com coxinha de costela e os churros gourmet fecharam nossa noite!',
  },
];

export const REELS_SHOWCASE: ReelItem[] = [
  {
    id: 'reel-1',
    title: 'Banana Nevada Maçaricada',
    caption: 'Doce de leite, chocolate branco derretido e banana dourada na hora.',
    views: '14,8 mil',
    duration: '0:24',
    image: ASSETS.bananaNevada,
  },
  {
    id: 'reel-2',
    title: 'Chuva de Nutella & Cookies',
    caption: 'Montando o Churro Gourmet mais pedido de Curitiba.',
    views: '22,1 mil',
    duration: '0:19',
    image: ASSETS.gourmetTradicional,
  },
  {
    id: 'reel-3',
    title: 'Bandeja Coração para Presente',
    caption: 'Mini churros espanhóis crocantes com potinhos de recheio.',
    views: '9,4 mil',
    duration: '0:31',
    image: ASSETS.copoBandeja,
  },
  {
    id: 'reel-4',
    title: 'Pastéis & Coxinhas Quentinhos',
    caption: 'Massa sequinha e crocante saindo direto da cozinha artesanal.',
    views: '11,2 mil',
    duration: '0:22',
    image: ASSETS.pasteisSalgados,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-horarios',
    question: 'Quais são os dias e horários de funcionamento?',
    answer:
      'Funcionamos às segundas, terças e quintas das 11h30 às 23h00; e aos sábados e domingos das 11h30 à 00h00. Às quartas e sextas-feiras permanecemos fechados para descanso e preparo da nossa produção artesanal.',
  },
  {
    id: 'faq-delivery',
    question: 'Como faço meu pedido para entrega?',
    answer:
      'Você pode pedir em um clique pelo botão luminoso do iFood no topo da página, escolher também pelo 99Food ou InstaDelivery, ou montar seu pedido aqui mesmo no cardápio digital e enviar direto para nosso WhatsApp (41) 98428-5246.',
  },
  {
    id: 'faq-local',
    question: 'Posso consumir no local ou retirar no balcão?',
    answer:
      'Sim! Nosso espaço na R. Francisco Derosso, 5865 (Alto Boqueirão) é um ambiente acolhedor, liderado por mulheres, amigável ao público LGBTQ+ e pet friendly (amigável a cães). Você pode saborear na hora, retirar no balcão ou encomendar bandejas para presente.',
  },
  {
    id: 'faq-opcoes',
    question: 'Quais opções vocês têm além dos churros?',
    answer:
      'Além dos nossos churros tradicionais, gourmet e espanhóis, preparamos pastéis fritos na hora com 9 sabores diferentes, porções individuais e família de salgados (coxinha de frango, coxinha de costela, bolinha de queijo e croquete de pizza), kits para presente e bebidas bem geladas.',
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
