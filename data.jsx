/* ============================================
   FULCO DOCERIA — Mock data + Icon system
   ============================================ */

// ---------- Lucide SVG icons (inline) ----------
const ICON_PATHS = {
  "shopping-bag": '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  "shopping-cart": '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  "home": '<path d="M3 9.5 12 2l9 7.5"/><path d="M5 9v11a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9"/>',
  "cookie": '<path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/>',
  "settings": '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  "plus": '<path d="M5 12h14"/><path d="M12 5v14"/>',
  "minus": '<path d="M5 12h14"/>',
  "menu": '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
  "search": '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  "heart": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  "map-pin": '<path d="M20 10c0 7-8 13-8 13s-8-6-8-13a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  "message-circle": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  "whatsapp": '<path d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4 7.94 7.94 0 0 0 5.1 15.85L4 20l4.25-1.11a7.93 7.93 0 0 0 3.8.97h.01a7.94 7.94 0 0 0 5.54-13.54zM12.05 18.5h-.01a6.6 6.6 0 0 1-3.36-.92l-.24-.14-2.49.65.67-2.43-.16-.25a6.6 6.6 0 0 1 10.21-8.18 6.55 6.55 0 0 1 1.92 4.66 6.62 6.62 0 0 1-6.54 6.61z"/><path d="M15.66 13.74c-.2-.1-1.18-.58-1.36-.65-.18-.07-.31-.1-.45.1-.13.2-.51.65-.62.78-.12.13-.23.15-.43.05a5.42 5.42 0 0 1-1.6-.99 6 6 0 0 1-1.1-1.38c-.12-.2 0-.31.09-.41.1-.09.2-.23.3-.35.1-.11.13-.2.2-.33.06-.13.03-.25-.02-.35-.05-.1-.45-1.08-.62-1.48-.16-.39-.32-.34-.45-.34h-.39c-.13 0-.34.05-.52.25s-.68.66-.68 1.62.7 1.88.8 2.01c.1.13 1.38 2.1 3.34 2.95.47.2.83.32 1.12.4.47.16.9.13 1.23.08.38-.05 1.18-.48 1.34-.94.17-.46.17-.86.12-.94-.05-.08-.18-.13-.38-.23z"/>',
  "edit-3": '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  "trash-2": '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  "star": '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  "instagram": '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  "phone": '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  "leaf": '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19.2 2.96c1.4 9.3-3.6 15.34-8.2 17.04Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/>',
  "sparkles": '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/>',
  "check": '<polyline points="20 6 9 17 4 12"/>',
  "check-circle": '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  "image": '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  "clock": '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  "shield-check": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  "truck": '<path d="M5 18H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h11v13"/><path d="M14 9h4l3 3v5a1 1 0 0 1-1 1h-2"/><circle cx="7.5" cy="18.5" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/>',
  "log-out": '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  "credit-card": '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>',
  "package": '<path d="m16.5 9.4-9-5.19"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
};

function Icon({ name, size = 20, stroke = 2, className = "", style }) {
  const path = ICON_PATHS[name];
  if (!path) return null;
  const isFilled = name === "whatsapp";
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isFilled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={isFilled ? 0 : stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      dangerouslySetInnerHTML={{ __html: path }}
    />
  );
}

// ---------- Formatters ----------
const BRL = (n) =>
  Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const splitBRL = (n) => {
  const s = BRL(n).replace("R$", "").trim();
  return { c: "R$", v: s };
};

// ---------- Mock data ----------
const CATEGORIES = [
  { id: "all", name: "Todos", icon: "sparkles" },
  { id: "brigadeiros", name: "Brigadeiros", icon: "cookie" },
  { id: "bolos", name: "Bolos", icon: "cookie" },
  { id: "tortas", name: "Tortas", icon: "cookie" },
  { id: "macarons", name: "Macarons", icon: "cookie" },
  { id: "doces", name: "Doces Finos", icon: "cookie" },
];

const INITIAL_PRODUCTS = [
  {
    id: "p1",
    name: "Brigadeiro Belga",
    category: "brigadeiros",
    price: 4.5,
    unit: "unidade",
    description: "Cacau belga 70% com flor de sal e granulado artesanal.",
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=900&auto=format&fit=crop&q=80",
    badge: "Mais vendido",
    featured: true,
  },
  {
    id: "p2",
    name: "Bolo Naked de Limão",
    category: "bolos",
    price: 145,
    unit: "bolo médio",
    description: "Massa amanteigada, creme de limão siciliano e merengue maçaricado.",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=900&auto=format&fit=crop&q=80",
    badge: "Novo",
    featured: true,
  },
  {
    id: "p3",
    name: "Torta de Maracujá",
    category: "tortas",
    price: 89,
    unit: "torta pequena",
    description: "Base de castanha, creme aerado e geleia de maracujá fresco.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&auto=format&fit=crop&q=80",
    featured: true,
  },
  {
    id: "p4",
    name: "Macaron Pistache & Rosa",
    category: "macarons",
    price: 8.5,
    unit: "unidade",
    description: "Crocante por fora, recheio de ganache de pistache com pétalas de rosa.",
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=900&auto=format&fit=crop&q=80",
    badge: "Edição limitada",
  },
  {
    id: "p5",
    name: "Brigadeiro Pistache",
    category: "brigadeiros",
    price: 5.5,
    unit: "unidade",
    description: "Doce de leite com pasta de pistache siciliano e crocante de amêndoas.",
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=900&auto=format&fit=crop&q=80",
  },
  {
    id: "p6",
    name: "Torta Tropézienne",
    category: "tortas",
    price: 132,
    unit: "torta grande",
    description: "Brioche dourado, creme diplomata e açúcar perolado.",
    image: "https://images.unsplash.com/photo-1626803775151-61d756612f97?w=900&auto=format&fit=crop&q=80",
  },
  {
    id: "p7",
    name: "Bolo Red Velvet",
    category: "bolos",
    price: 165,
    unit: "bolo médio",
    description: "Massa aveludada com cream cheese de baunilha bourbon.",
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=900&auto=format&fit=crop&q=80",
  },
  {
    id: "p8",
    name: "Pavê Trufado",
    category: "doces",
    price: 78,
    unit: "porção 500g",
    description: "Camadas de biscoito, ganache meio amargo e chantilly de baunilha.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&auto=format&fit=crop&q=80",
  },
  {
    id: "p9",
    name: "Brigadeiro Maracujá",
    category: "brigadeiros",
    price: 4.5,
    unit: "unidade",
    description: "Brigadeiro branco com geleia de maracujá selvagem por dentro.",
    image: "https://images.unsplash.com/photo-1612203985729-70726954388c?w=900&auto=format&fit=crop&q=80",
  },
  {
    id: "p10",
    name: "Macaron de Café",
    category: "macarons",
    price: 8.5,
    unit: "unidade",
    description: "Ganache de café etiópio com toque de cardamomo.",
    image: "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=900&auto=format&fit=crop&q=80",
  },
  {
    id: "p11",
    name: "Mil Folhas Clássico",
    category: "doces",
    price: 14,
    unit: "fatia",
    description: "Massa folhada crocante com creme patissière de baunilha de Madagascar.",
    image: "https://images.unsplash.com/photo-1464195244916-405fa0a82545?w=900&auto=format&fit=crop&q=80",
  },
  {
    id: "p12",
    name: "Cheesecake Frutas Vermelhas",
    category: "tortas",
    price: 98,
    unit: "torta média",
    description: "Cremoso de cream cheese sobre base de biscoito amanteigado e coulis de frutas.",
    image: "https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=900&auto=format&fit=crop&q=80",
    badge: "Favorito",
    featured: true,
  },
];

// Shop info
const SHOP = {
  brand: "Naju Fulco",
  brandSub: "Confeitaria",
  phone: "5511943988612",
  phoneDisplay: "(11) 94398-8612",
  address: "São Paulo · entregas em toda a capital",
  instagram: "@fulco.doceria",
  instagramUrl: "https://instagram.com/fulco.doceria",
  openHours: "Terça a sábado · 10h às 19h",
  logo: "assets/logo.jpeg",
};

// Hero images (parallax + visual)
const HERO_IMAGES = {
  main: "assets/brigadeiros-natal.jpeg",
  f1: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&auto=format&fit=crop&q=80",
  f2: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&auto=format&fit=crop&q=80",
  parallax1: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=1800&auto=format&fit=crop&q=80",
  parallax2: "https://images.unsplash.com/photo-1464195244916-405fa0a82545?w=1800&auto=format&fit=crop&q=80",
  brigadeiros: "assets/brigadeiros-natal.jpeg",
};

// Export to global
Object.assign(window, {
  Icon,
  BRL,
  splitBRL,
  CATEGORIES,
  INITIAL_PRODUCTS,
  SHOP,
  HERO_IMAGES,
});
