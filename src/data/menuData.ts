export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  priceLabel?: string;
  category:
    | 'especiais'
    | 'gourmet'
    | 'tradicional'
    | 'recheios'
    | 'cookies'
    | 'porcoes'
    | 'bebidas';
  highlightTag?: string;
  image?: string;
  images?: string[];
  video?: string;
  isChurro?: boolean;
  allowSpecialToppings?: boolean;
  flavorLabel?: string;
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

export interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  menuCategory: 'especiais' | 'gourmet' | 'tradicional' | 'cookies';
  image: string;
  priceText?: string;
}

export const ASSETS = {
  heroFantasia: '/src/assets/images/hero_churros_fantasia_1796502701300.jpg',
  bananaNevada:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539251/WhatsApp_Image_2026-12-10_at_2.26.28_PM_1.jpg',
  copoBandeja:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539252/WhatsApp_Image_2026-12-10_at_2.26.28_PM_2.jpg',
  gourmetTradicional:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539253/WhatsApp_Image_2026-12-10_at_2.34.43_PM_1.jpg',
  pasteisSalgados:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797088390/WhatsApp_Image_2026-12-10_at_7.41.03_PM.jpg',
  bandejaCoracao:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539253/WhatsApp_Image_2026-12-10_at_2.34.42_PM.jpg',
  churrosCoracao:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539254/WhatsApp_Image_2026-12-10_at_2.34.42_PM_1.jpg',
  brownieChocolate:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539253/WhatsApp_Image_2026-12-10_at_2.26.31_PM.jpg',
  comboFamiliar:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539252/WhatsApp_Image_2026-12-10_at_2.26.29_PM_3.jpg',
  cookieKinderBueno:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539251/WhatsApp_Image_2026-12-10_at_2.31.14_PM.jpg',
  churroTradicionalFoto:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539251/WhatsApp_Image_2026-12-10_at_2.26.29_PM_2.jpg',
  cookieNormal:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797541191/WhatsApp_Image_2026-12-10_at_2.32.19_PM.jpg',
  cookieNutella:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797692426/WhatsApp_Image_2026-12-19_at_11.56.14_AM.jpg',
  churrosEspanhois1:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539252/WhatsApp_Image_2026-12-10_at_2.26.30_PM.jpg',
  churrosEspanhois2:
    'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539253/WhatsApp_Image_2026-12-10_at_2.34.43_PM.jpg',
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

export const COOKIE_TONE_FLAVORS = [
  {
    id: 'cookietone-nutella',
    name: 'Nutella',
    fullName: 'Cookietone — Nutella',
    price: 30.0,
    description: 'Recheio generoso de Nutella original em massa artesanal dourada e macia.',
  },
  {
    id: 'cookietone-bueno',
    name: 'Bueno',
    fullName: 'Cookietone — Bueno',
    price: 29.9,
    description: 'Creme aveludado estilo Kinder Bueno com chocolate e avelã em massa artesanal.',
  },
  {
    id: 'cookietone-doce-de-leite',
    name: 'Doce de leite',
    fullName: 'Cookietone — Doce de leite',
    price: 28.5,
    description: 'Doce de leite cremoso tradicional envolto em cookie macio e casquinha dourada.',
  },
];

export const COOKIE_TONE_ITEM = {
  id: 'cookie-tone',
  name: 'Cookietone Artesanal',
  description:
    'Cookie artesanal macio por dentro, casquinha dourada por fora e recheio cremoso irresistível. Produção exclusiva feita sob encomenda com unidades limitadas!',
  price: 28.5,
  badge: 'Feito sob encomenda · Unidades limitadas',
  flavors: COOKIE_TONE_FLAVORS,
  whatsappOrderUrl:
    'https://wa.me/5541984285246?text=Ol%C3%A1!%20Gostaria%20de%20encomendar%20o%20Cookietone%20(feito%20sob%20encomenda%20-%20unidades%20limitadas)%20da%20Casa%20dos%20Churros!',
};

export const COOKIE_BANNER_IMAGES = [
  'https://res.cloudinary.com/ht6dpijm/image/upload/v1797088390/WhatsApp_Image_2026-12-10_at_7.29.28_PM.jpg',
  'https://res.cloudinary.com/ht6dpijm/image/upload/v1797088390/WhatsApp_Image_2026-12-10_at_7.32.36_PM.jpg',
  'https://res.cloudinary.com/ht6dpijm/image/upload/v1797088390/WhatsApp_Image_2026-12-10_at_7.37.08_PM.jpg',
  'https://res.cloudinary.com/ht6dpijm/image/upload/v1797088390/WhatsApp_Image_2026-12-10_at_7.41.03_PM.jpg',
];

export const GOURMET_SHOWCASE_IMAGES = [
  {
    src: 'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539253/WhatsApp_Image_2026-12-10_at_2.34.43_PM_1.jpg',
    caption: 'Churro Gourmet com cobertura brilhante e confeitos artesanais',
  },
  {
    src: 'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539252/WhatsApp_Image_2026-12-10_at_2.26.30_PM_1.jpg',
    caption: 'Recheio cremoso por dentro e adicionais especiais por cima',
  },
  {
    src: 'https://res.cloudinary.com/ht6dpijm/image/upload/v1797539252/WhatsApp_Image_2026-12-10_at_2.34.42_PM_2.jpg',
    caption: 'Produção fresquinha feita na hora para derreter na boca',
  },
];

export const PRODUCT_SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'show-churros-coracao',
    title: 'Churros de Coração',
    subtitle: 'Formato apaixonante, crocante por fora e recheado por dentro',
    categoryLabel: 'Edição Especial',
    menuCategory: 'especiais',
    image: ASSETS.churrosCoracao,
    priceText: 'Especial da Casa',
  },
  {
    id: 'show-bandeja-coracao',
    title: 'Bandeja de Coração',
    subtitle: 'Mini churros para presentear com recheio cremoso e confeitos',
    categoryLabel: 'Para Presentear',
    menuCategory: 'especiais',
    image: ASSETS.bandejaCoracao,
    priceText: 'R$ 28,00',
  },
  {
    id: 'show-brownie-chocolate',
    title: 'Brownie de Chocolate',
    subtitle: 'Casquinha crocante e interior úmido super chocolatudo',
    categoryLabel: 'Doce Artesanal',
    menuCategory: 'especiais',
    image: ASSETS.brownieChocolate,
    priceText: 'Sob encomenda / Loja',
  },
  {
    id: 'show-combo-familiar',
    title: 'Churros Combo Familiar',
    subtitle: 'Kit com 4 churros artesanais quentinhos para dividir',
    categoryLabel: 'Kit Família',
    menuCategory: 'especiais',
    image: ASSETS.comboFamiliar,
    priceText: 'R$ 35,00',
  },
  {
    id: 'show-churros-copo',
    title: 'Churros no Copo',
    subtitle: 'Copo 500ml com mini churros espanhóis, 60g de recheio e confeito',
    categoryLabel: 'Sucesso de Vendas',
    menuCategory: 'especiais',
    image: ASSETS.copoBandeja,
    priceText: 'R$ 23,00',
  },
  {
    id: 'show-cookie-kinder',
    title: 'Cookie de Kinder Bueno',
    subtitle: 'Massa artesanal macia com pedaços e creme estilo Kinder Bueno',
    categoryLabel: 'Menu de Cookies',
    menuCategory: 'cookies',
    image: ASSETS.cookieKinderBueno,
    priceText: 'Especial Cookies',
  },
  {
    id: 'show-banana-nevada',
    title: 'Churros de Banana Nevada',
    subtitle: 'Doce de leite cremoso, chocolate branco e banana maçaricada',
    categoryLabel: 'Clássico da Casa',
    menuCategory: 'especiais',
    image: ASSETS.bananaNevada,
    priceText: 'R$ 17,50',
  },
  {
    id: 'show-churros-tradicional',
    title: 'Churros Tradicional',
    subtitle: 'Açúcar e canela na medida certa com doce de leite ou chocolate',
    categoryLabel: 'Tradicional',
    menuCategory: 'tradicional',
    image: ASSETS.churroTradicionalFoto,
    priceText: 'R$ 9,50 cada',
  },
  {
    id: 'show-cookie-normal',
    title: 'Cookie Normal',
    subtitle: 'Cookie tradicional com gotas de chocolate, dourado por fora e macio',
    categoryLabel: 'Menu de Cookies',
    menuCategory: 'cookies',
    image: ASSETS.cookieNormal,
    priceText: 'R$ 12,00',
  },
];

export const COOKIES_ITEMS: MenuItem[] = [
  {
    id: 'cookietone-nutella',
    name: 'Cookietone — Nutella',
    description:
      'Feito sob encomenda · Unidades limitadas. Recheio generoso de Nutella original em massa artesanal dourada e macia.',
    price: 30.0,
    highlightTag: 'SOB ENCOMENDA · LIMITADO',
    category: 'cookies',
    video: VIDEOS.cookieVideo,
    image: ASSETS.cookieNutella,
  },
  {
    id: 'cookietone-bueno',
    name: 'Cookietone — Bueno',
    description:
      'Feito sob encomenda · Unidades limitadas. Creme aveludado estilo Kinder Bueno com chocolate e avelã.',
    price: 29.9,
    highlightTag: 'SOB ENCOMENDA · LIMITADO',
    category: 'cookies',
    image: ASSETS.cookieKinderBueno,
  },
  {
    id: 'cookietone-doce-de-leite',
    name: 'Cookietone — Doce de leite',
    description:
      'Feito sob encomenda · Unidades limitadas. Doce de leite cremoso tradicional em massa artesanal.',
    price: 28.5,
    highlightTag: 'SOB ENCOMENDA · LIMITADO',
    category: 'cookies',
    image: ASSETS.cookieNormal,
  },
  {
    id: 'cookie-kinder-bueno',
    name: 'Cookie de Kinder Bueno',
    description:
      'Cookie artesanal preparado com recheio cremoso de avelã e chocolate ao leite estilo Kinder Bueno.',
    price: 0,
    priceLabel: 'Consultar no WhatsApp',
    highlightTag: 'ESPECIAL',
    category: 'cookies',
    image: ASSETS.cookieKinderBueno,
  },
  {
    id: 'cookie-tradicional-choco',
    name: 'Cookie Normal (Gotas de Chocolate)',
    description:
      'Cookie crocante nas bordas e macio no centro, preparado artesanalmente com gotas de chocolate.',
    price: 12.0,
    category: 'cookies',
    image: ASSETS.cookieNormal,
  },
  {
    id: 'cookie-recheado-nutella',
    name: 'Cookie de Nutella (ou Recheado com Doce de Leite)',
    description:
      'Cookie artesanal generosamente recheado à sua escolha (Nutella Original, Doce de Leite ou Chocolate).',
    price: 15.0,
    highlightTag: 'RECHEADO',
    category: 'cookies',
    image: ASSETS.cookieNutella,
  },
];

const CHURRO_STANDARD_FILLINGS = [
  { name: 'Doce de Leite Tradicional', extraPrice: 0 },
  { name: 'Chocolate', extraPrice: 0 },
  { name: 'Frutas Vermelhas', extraPrice: 2.0 },
  { name: 'Goiabada', extraPrice: 2.0 },
  { name: 'Nutella Original', extraPrice: 3.5 },
  { name: 'Chocolate Branco + Cookies', extraPrice: 3.5 },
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
    isChurro: true,
  },
  {
    id: 'churros-no-copo',
    name: 'Churros no Copo (500ml)',
    description:
      'Mini churros espanhóis super crocantes servidos no copo com 60g de recheio cremoso e confeito simples ou especial à sua escolha.',
    price: 23.0,
    category: 'especiais',
    image: ASSETS.copoBandeja,
    isChurro: true,
    flavorLabel: 'Escolha o recheio (60g):',
    flavors: CHURRO_STANDARD_FILLINGS,
  },
  {
    id: 'bandeja-espanhois',
    name: 'Bandeja de Churros Espanhóis',
    description:
      '10 unidades de massa fina e crocante acompanhadas de 60g de recheio e confeito simples ou especial à sua escolha.',
    price: 25.0,
    priceLabel: 'A partir de R$ 25,00',
    category: 'especiais',
    image: ASSETS.churrosEspanhois1,
    images: [ASSETS.churrosEspanhois1, ASSETS.churrosEspanhois2],
    isChurro: true,
    flavorLabel: 'Escolha o recheio (60g):',
    flavors: CHURRO_STANDARD_FILLINGS,
  },
  {
    id: 'bandeja-coracao',
    name: 'Para Presentear – Bandeja Coração',
    description:
      'Bandeja em formato de coração com mini churros recheados, 60g de recheio cremoso e confeito simples ou especial à sua escolha.',
    price: 28.0,
    highlightTag: 'PRESENTE',
    category: 'especiais',
    image: ASSETS.bandejaCoracao,
    isChurro: true,
    flavorLabel: 'Escolha o recheio (60g):',
    flavors: CHURRO_STANDARD_FILLINGS,
  },
  {
    id: 'churros-de-coracao',
    name: 'Churros de Coração',
    description:
      'Churros artesanais moldados em formato de coração, crocantes e recheados na hora com confeito simples ou especial à sua escolha.',
    price: 0,
    priceLabel: 'Consultar no WhatsApp',
    highlightTag: 'ESPECIAL',
    category: 'especiais',
    image: ASSETS.churrosCoracao,
    isChurro: true,
    flavorLabel: 'Escolha o recheio:',
    flavors: CHURRO_STANDARD_FILLINGS,
  },
  {
    id: 'brownie-chocolate',
    name: 'Brownie de Chocolate Artesanal',
    description:
      'Brownie de chocolate intenso com casquinha craquelada por fora e massa super úmida por dentro.',
    price: 0,
    priceLabel: 'Consultar no WhatsApp',
    category: 'especiais',
    image: ASSETS.brownieChocolate,
    isChurro: false,
  },
  {
    id: 'combo-familia',
    name: 'Combo Família (Kit 4 Unidades)',
    description:
      'Kit especial com 4 churros artesanais. Recheios disponíveis: Chocolate, Doce de Leite ou Misto. Somente complementos simples (granulado colorido, granulado misto, chocoball ou coco ralado).',
    price: 35.0,
    category: 'especiais',
    image: ASSETS.comboFamiliar,
    isChurro: true,
    allowSpecialToppings: false,
    flavorLabel: 'Escolha o recheio do combo:',
    flavors: [
      { name: 'Chocolate', extraPrice: 0 },
      { name: 'Doce de Leite', extraPrice: 0 },
      { name: 'Misto', extraPrice: 0 },
    ],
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
    image: ASSETS.churroTradicionalFoto,
    isChurro: true,
  },
  {
    id: 'churro-tradicional-chocolate',
    name: 'Churro Tradicional — Chocolate',
    description: 'Massa artesanal passadinha no açúcar e canela com recheio intenso de chocolate.',
    price: 9.5,
    category: 'tradicional',
    image: ASSETS.churroTradicionalFoto,
    isChurro: true,
  },
  {
    id: 'churro-tradicional-misto',
    name: 'Churro Tradicional — Misto',
    description: 'O equilíbrio clássico de doce de leite tradicional com chocolate cremoso por dentro.',
    price: 9.5,
    category: 'tradicional',
    image: ASSETS.churroTradicionalFoto,
    isChurro: true,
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
    category: 'porcoes',
  },
  {
    id: 'pastel-queijo',
    name: 'Pastel de Queijo',
    description: 'Clássico pastel sequinho com queijo derretido em abundância.',
    price: 11.5,
    category: 'porcoes',
  },
  {
    id: 'pastel-carne',
    name: 'Pastel de Carne',
    description: 'Carne moída refogada com tempero caseiro envolvida em massa sequinha.',
    price: 11.5,
    category: 'porcoes',
  },
  {
    id: 'pastel-carne-queijo',
    name: 'Pastel de Carne com Queijo',
    description: 'Combinação campeã de carne temperada com queijo derretido.',
    price: 12.0,
    category: 'porcoes',
  },
  {
    id: 'pastel-pizza',
    name: 'Pastel de Pizza',
    description: 'Queijo derretido, presunto, tomate e orégano na massa crocante.',
    price: 12.0,
    category: 'porcoes',
  },
  {
    id: 'pastel-palmito',
    name: 'Pastel de Palmito',
    description: 'Recheio cremoso de palmito selecionado preparado artesanalmente.',
    price: 12.0,
    category: 'porcoes',
  },
  {
    id: 'pastel-frango-queijo',
    name: 'Pastel de Frango com Queijo',
    description: 'Frango desfiado suculento combinado com queijo derretido.',
    price: 12.0,
    category: 'porcoes',
  },
  {
    id: 'pastel-frango-palmito',
    name: 'Pastel de Frango com Palmito',
    description: 'Recheio duplo caprichado de frango desfiado com palmito cremoso.',
    price: 13.0,
    category: 'porcoes',
  },
  {
    id: 'pastel-frango-catupiry',
    name: 'Pastel de Frango com Catupiry',
    description: 'Frango desfiado temperado com requeijão cremoso tipo Catupiry.',
    price: 13.0,
    category: 'porcoes',
  },
];

export const PORCOES_ITEMS: MenuItem[] = [
  {
    id: 'porcao-individual',
    name: 'Porção Individual',
    description:
      'Mix quentinho com coxinha de frango, coxinha de costela, bolinha de queijo e croquete de pizza.',
    price: 35.0,
    category: 'porcoes',
    image: ASSETS.pasteisSalgados,
  },
  {
    id: 'porcao-familia',
    name: 'Porção Família',
    description:
      'Porção generosa para compartilhar: coxinha de frango, coxinha de costela, bolinha de queijo e croquete de pizza.',
    price: 55.0,
    highlightTag: 'FAMÍLIA',
    category: 'porcoes',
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
    image: ASSETS.bandejaCoracao,
  },
  {
    id: 'reel-4',
    title: 'Churros Combo Familiar & Copo',
    caption: 'Porções caprichadas e churros quentinhos saindo direto da cozinha.',
    views: '11,2 mil',
    duration: '0:22',
    image: ASSETS.comboFamiliar,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-horarios',
    question: 'Quais são os dias e horários de funcionamento?',
    answer:
      'Para consumo em loja: de segunda a domingo das 12h00 às 22h00 (fechado às quartas-feiras). Para delivery e retirada: de segunda a quinta das 12h00 às 23h00, e às sextas, sábados e domingos até às 00h00 (fechado às quartas-feiras).',
  },
  {
    id: 'faq-delivery',
    question: 'Como faço meu pedido para entrega?',
    answer:
      'Você pode pedir em um clique pelo botão luminoso do iFood no topo da página, escolher pelo 99Food, ou montar seu pedido personalizado (escolhendo recheios, complementos, adicionais, ketchup, maionese e guardanapos) aqui no site e enviar direto para o WhatsApp (41) 98428-5246.',
  },
  {
    id: 'faq-local',
    question: 'Posso consumir no local ou retirar no balcão?',
    answer:
      'Sim! Nosso espaço na R. Francisco Derosso, 5865 (Alto Boqueirão) atende para consumo em loja das 12h00 às 22h00 (exceto quartas) e retirada até 23h/00h. Ambiente acolhedor, liderado por mulheres, amigável ao público LGBTQ+ e pet friendly.',
  },
  {
    id: 'faq-opcoes',
    question: 'Quais opções vocês têm além dos churros?',
    answer:
      'Além dos nossos churros tradicionais, gourmet e espanhóis, contamos com o menu de cookies (incluindo Cookie Tone sob encomenda), pastéis fritos na hora, porções individual e família, kits para presente e bebidas bem geladas.',
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
