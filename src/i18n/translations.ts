// All site texts in the three supported languages.
// "pt" is the reference: "en" and "es" must have exactly the same structure
// (TypeScript shows an error if a key is missing).
// Lists are read by position, so keep the same order in every language.

export type Lang = "pt" | "en" | "es";

export const languages: Lang[] = ["pt", "en", "es"];

// Value used in <html lang="..."> (screen readers, browser translation, SEO)
export const htmlLang: Record<Lang, string> = {
  pt: "pt-BR",
  en: "en",
  es: "es",
};

export function isLang(value: unknown): value is Lang {
  return value === "pt" || value === "en" || value === "es";
}

const pt = {
  // Floating button in the bottom-right corner
  backToTop: "Voltar ao topo da página",
  // Browser tab title and search result description
  meta: {
    title: "Grupo EuroFrut",
    description:
      "Frutas selecionadas do Vale do São Francisco para supermercados, distribuidores e importadores, com rastreabilidade e certificação GlobalG.A.P.",
  },
  header: {
    homeAria: "Grupo EuroFrut - página inicial",
    logoAlt: "Logo Grupo EuroFrut",
    languageAria: "Selecionar idioma",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    links: ["O grupo", "Produtos", "Qualidade", "Sou Produtor", "Contato"],
  },
  hero: {
    imageAlt: "Vista aérea de um pomar no Vale do São Francisco ao pôr do sol",
    badge: "OPERAÇÃO CORPORATIVA & REDES GLOBAIS",
    titleHighlight: "Frutas selecionadas",
    titleLine2: "para quem compra",
    titleLine3: "em escala.",
    descriptionLine1:
      "Conectamos produção, qualidade e distribuição para abastecer supermercados,",
    descriptionLine2: "distribuidores e grandes compradores.",
    highlights: [
      { strong: "GlobalG.A.P.", rest: "Certificação" },
      { strong: "+20 Anos", rest: "de Tradição" },
      { strong: "Packing House", rest: "Próprio" },
    ],
    cta: "VER CATÁLOGO",
    scroll: "ROLE PARA EXPLORAR",
  },
  flow: {
    stepLabel: "ETAPA",
    steps: [
      { title: "Produtor", description: "Colheita orientada no campo" },
      { title: "Originação", description: "Seleção e conformidade" },
      { title: "Packing House", description: "Padronização e embalagem" },
      { title: "Distribuição", description: "Cadeia de frio e rastreio" },
      { title: "Porto", description: "Exportação marítima" },
      { title: "Mercado", description: "Gôndola e mesa do cliente" },
    ],
  },
  timeline: {
    label: "TRAJETÓRIA INSTITUCIONAL",
    title: "Do campo ao seu negócio.",
    description:
      "O Grupo EuroFrut consolidou mais de duas décadas de expertise em cadeia de suprimentos agrícolas, alinhando produtores certificados à demanda exigente do grande varejo.",
    items: [
      {
        title: "ORIGEM",
        description:
          "Constituição das empresas Jundal, voltada para a exportação, e EuroFrut, inicialmente direcionada ao mercado interno.",
      },
      {
        title: "PRODUÇÃO E DISTRIBUIÇÃO",
        description:
          "Parcerias nos polos produtivos do Vale do São Francisco, do Sudeste e do Nordeste.",
      },
      {
        title: "MERCADO NACIONAL",
        description:
          "Ampliação da rede de distribuição e consolidação de parcerias com importantes players do setor.",
      },
      {
        title: "EXPORTAÇÃO",
        description:
          "Frotas monitoradas com controle de atmosfera para abastecimento contínuo.",
      },
    ],
  },
  standard: {
    label: "Padrão operacional",
    titleStart: "Qualidade começa antes da fruta chegar",
    titleEnd: "à sua loja.",
    description:
      "Cada etapa do nosso processo é pensada para garantir que a fruta chegue ao seu negócio com o padrão que seus clientes esperam.",
    steps: [
      "Seleção",
      "Padronização",
      "Origem",
      "Conservação",
      "Logística",
      "Regularidade",
    ],
  },
  catalog: {
    label: "LINHA DE FORNECIMENTO",
    badge: "Safra Ativa",
    title: "Catálogo de frutas",
    filters: ["Todos", "Mercado interno", "Exportação"],
    products: [
      { name: "Manga Palmer / Tommy", imageAlt: "Mangas maduras com casca vermelha e verde, amontoadas", detail: "Calibres 6 a 12 | Vale S. Francisco", status: "Disponível" },
      { name: "Uva de Mesa Fina", imageAlt: "Cachos de uva roxa empilhados", detail: "Clamshell 500 g e Caixas | Petrolina", status: "Disponível" },
      { name: "Maracujá Azedo", imageAlt: "Maracujás amarelos de casca lisa e brilhante", detail: "Classificação Especial Graúdo", status: "Disponível" },
      { name: "Abacate & Avocado", imageAlt: "Abacates verdes de casca brilhante, lado a lado", detail: "Calibres Comerciais SP / MG", status: "Disponível" },
      { name: "Mamão Papaya / Formosa", imageAlt: "Mamões amarelos maduros, alguns envoltos em papel de proteção", detail: "Caixa Reforçada | ES / RN", status: "Disponível" },
      { name: "Limão Tahiti", imageAlt: "Limões Tahiti verdes empilhados", detail: "Padrão Exportação & Nacional", status: "Disponível" },
    ],
    quote: "Cotar",
    searchLabel: "Pesquisar produto",
    searchPlaceholder: "Pesquisar produto...",
    clearSearch: "Limpar pesquisa",
    noResults: "Nenhum produto encontrado",
    paginationLabel: "Páginas do catálogo",
    previousPage: "Página anterior",
    nextPage: "Próxima página",
    pageLabel: "Página",
  },
  export: {
    badge: "Padrão internacional",
    titleLine1: "Frutas brasileiras para o mercado",
    titleLine2: "global",
    group: "GRUPO",
    culturesLabel: "Culturas de exportação",
    cultures: ["MANGA", "UVA", "MARACUJÁ", "ABACATE", "MAMÃO", "MELÃO", "LIMÃO"],
    steps: [
      {
        title: "Origem",
        description:
          "Regiões produtoras do Brasil — Vale do São Francisco, Mossoró (RN) e outras áreas estratégicas de fruticultura.",
      },
      {
        title: "Rota logística",
        description:
          "Casa de embalagem → centro de distribuição → porto → mercados internacionais.",
      },
      {
        title: "Mercados",
        description:
          "Conexão com compradores e distribuidores internacionais através de estrutura logística consolidada.",
      },
    ],
    advantages: [
      { title: "Qualidade", description: "Padrões rigorosos de seleção e classificação para mercados exigentes." },
      { title: "Rastreabilidade", description: "Monitoramento de toda a cadeia, garantindo controle e segurança." },
      { title: "Segurança alimentar", description: "Boas práticas de produção e controle fitossanitário em toda a cadeia." },
      { title: "Logística", description: "Infraestrutura de distribuição conectando regiões produtoras a diferentes mercados." },
    ],
    domesticWholesale: "Atacado Nacional",
    activeExport: "Exportação Ativa",
    coldChain: "COLD CHAIN MARÍTIMA",
    regularRoutes: "Rotas Regulares",
    season: "SAFRA 2025",
    shipImageAlt: "Navio porta-contêineres carregado em um porto, com guindastes de carga",
    certifiedTitle: "Culturas homologadas para comércio exterior",
    certifications: [
      { name: "MANGA TOMMY / PALMER", title: "Calibres 6 a 12", detail: "Caixa 4 kg exportação" },
      { name: "UVA DE MESA FINA", title: "Sem Semente", detail: "Clamshell 500 g" },
      { name: "LIMÃO TAHITI", title: "Classificação", detail: "Caixa 4,5 kg ref." },
    ],
  },
  contact: {
    label: "Mesa comercial B2B",
    title: "Solicite Atendimento Comercial",
    description:
      "Nossos consultores corporativos realizam o dimensionamento de cargas e cotações sob medida para redes de supermercados, atacadistas e centros de distribuição.",
    regions: [
      {
        name: "Nordeste",
        cities: "Mossoró (RN), Vale do São Francisco (PE/BA), Jaguaribe (CE)",
        products: "Melão, Mamão, Uva, Manga, Maracujá",
      },
      {
        name: "Sudeste",
        cities: "São Paulo (SP), Minas Gerais (MG), Espírito Santo (ES), Rio de Janeiro (RJ)",
        products: "Limão, Abacate, Mamão, Manga",
      },
      {
        name: "Centro-Oeste",
        cities: "Goiás (GO), Mato Grosso (MT)",
        products: "Abacate, Manga",
      },
    ],
    citiesLabel: "Cidades:",
    productsLabel: "Produtos:",
    mapTitle: "Mapa de localização de Recife, Pernambuco",
    openMaps: "Abrir no Maps",
    nameLabel: "Nome completo",
    namePlaceholder: "Seu nome completo",
    emailLabel: "E-mail profissional",
    emailPlaceholder: "exemplo@empresa.com",
    submit: "Enviar",
    // Confirmation window shown after "Enviar" (nothing is actually sent or stored)
    successTitle: "Solicitação enviada!",
    successThanks: "Obrigado",
    successMessage: "Nossa equipe comercial entrará em contato em breve pelo e-mail",
    successClose: "Fechar",
  },
  presence: {
    label: "Presença & conformidade global",
    title: "Certificações de excelência e presença em mais de 15 países.",
    description:
      "Atendemos às mais rigorosas auditorias técnicas e sanitárias do mercado internacional, abastecendo os maiores centros de distribuição da Europa, América do Norte e Oriente Médio.",
    indicators: ["PAÍSES ATENDIDOS", "RASTREABILIDADE", "ANOS DE EXPERIÊNCIA"],
  },
  footer: {
    group: "GRUPO",
    hectaresValue: "+1.500",
    hectaresLabel: "Hectares monitorados",
    tonsValue: "+3.800",
    tonsLabel: "Toneladas expedidas/mês",
    navTitle: "Navegação",
    nav: ["Catálogo Safra", "Fluxo de Compra", "Mesa Comercial"],
    opsTitle: "Operações B2B",
    hours: "Segunda a sexta | das 7h às 18h",
    onCall: "Plantão Logístico 24h",
    copyright: "© 2025 Grupo EuroFruit Atacado e Exportação S.A.",
    exclusive: "Canal exclusivo para pessoas jurídicas e compras corporativas.",
  },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  // Floating button in the bottom-right corner
  backToTop: "Back to top of page",
  // Browser tab title and search result description
  meta: {
    title: "Grupo EuroFrut",
    description:
      "Selected fruit from Brazil's São Francisco Valley for supermarkets, distributors and importers, with full traceability and GlobalG.A.P. certification.",
  },
  header: {
    homeAria: "Grupo EuroFrut - home page",
    logoAlt: "EuroFrut Group logo",
    languageAria: "Select language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    links: ["About us", "Products", "Quality", "For Growers", "Contact"],
  },
  hero: {
    imageAlt: "Aerial view of an orchard in the São Francisco Valley at sunset",
    badge: "CORPORATE OPERATIONS & GLOBAL NETWORKS",
    titleHighlight: "Selected fruit",
    titleLine2: "for those who buy",
    titleLine3: "at scale.",
    descriptionLine1:
      "We connect production, quality and distribution to supply supermarkets,",
    descriptionLine2: "distributors and large-scale buyers.",
    highlights: [
      { strong: "GlobalG.A.P.", rest: "Certified" },
      { strong: "20+ Years", rest: "of Tradition" },
      { strong: "In-house", rest: "Packing House" },
    ],
    cta: "VIEW CATALOG",
    scroll: "SCROLL TO EXPLORE",
  },
  flow: {
    stepLabel: "STEP",
    steps: [
      { title: "Grower", description: "Guided harvest in the field" },
      { title: "Sourcing", description: "Selection and compliance" },
      { title: "Packing House", description: "Standardization and packing" },
      { title: "Distribution", description: "Cold chain and tracking" },
      { title: "Port", description: "Sea freight export" },
      { title: "Market", description: "From shelf to the customer's table" },
    ],
  },
  timeline: {
    label: "OUR HISTORY",
    title: "From the field to your business.",
    description:
      "Grupo EuroFrut has built more than two decades of expertise in agricultural supply chains, connecting certified growers with the demanding needs of large-scale retail.",
    items: [
      {
        title: "ORIGIN",
        description:
          "Founding of Jundal, focused on exports, and EuroFrut, initially focused on the domestic market.",
      },
      {
        title: "PRODUCTION AND DISTRIBUTION",
        description:
          "Partnerships in the São Francisco Valley, Southeast and Northeast growing regions.",
      },
      {
        title: "DOMESTIC MARKET",
        description:
          "Expansion of the distribution network and consolidation of partnerships with major industry players.",
      },
      {
        title: "EXPORT",
        description:
          "Monitored fleets with controlled atmosphere for continuous supply.",
      },
    ],
  },
  standard: {
    label: "Operational standard",
    titleStart: "Quality starts before the fruit reaches",
    titleEnd: "your store.",
    description:
      "Every step of our process is designed to ensure the fruit reaches your business with the standard your customers expect.",
    steps: [
      "Selection",
      "Standardization",
      "Origin",
      "Storage",
      "Logistics",
      "Consistency",
    ],
  },
  catalog: {
    label: "SUPPLY LINE",
    badge: "Active Season",
    title: "Fruit catalog",
    filters: ["All", "Domestic market", "Export"],
    products: [
      { name: "Palmer / Tommy Mango", imageAlt: "Ripe mangoes with red and green skin, piled together", detail: "Sizes 6 to 12 | São Francisco Valley", status: "Available" },
      { name: "Premium Table Grapes", imageAlt: "Bunches of purple grapes piled up", detail: "500 g Clamshell and Boxes | Petrolina", status: "Available" },
      { name: "Sour Passion Fruit", imageAlt: "Yellow passion fruits with smooth, glossy skin", detail: "Special Large Grade", status: "Available" },
      { name: "Avocado & Hass Avocado", imageAlt: "Glossy green avocados side by side", detail: "Commercial Sizes SP / MG", status: "Available" },
      { name: "Papaya / Formosa Papaya", imageAlt: "Ripe yellow papayas, some wrapped in protective paper", detail: "Reinforced Box | ES / RN", status: "Available" },
      { name: "Tahiti Lime", imageAlt: "Green Tahiti limes piled up", detail: "Export & Domestic Standard", status: "Available" },
    ],
    quote: "Get a quote",
    searchLabel: "Search product",
    searchPlaceholder: "Search product...",
    clearSearch: "Clear search",
    noResults: "No products found",
    paginationLabel: "Catalog pages",
    previousPage: "Previous page",
    nextPage: "Next page",
    pageLabel: "Page",
  },
  export: {
    badge: "International standard",
    titleLine1: "Brazilian fruit for the",
    titleLine2: "global market",
    group: "GROUP",
    culturesLabel: "Export crops",
    cultures: ["MANGO", "GRAPE", "PASSION FRUIT", "AVOCADO", "PAPAYA", "MELON", "LIME"],
    steps: [
      {
        title: "Origin",
        description:
          "Brazilian growing regions — São Francisco Valley, Mossoró (RN) and other strategic fruit-growing areas.",
      },
      {
        title: "Logistics route",
        description:
          "Packing house → distribution center → port → international markets.",
      },
      {
        title: "Markets",
        description:
          "Connection with international buyers and distributors through a consolidated logistics structure.",
      },
    ],
    advantages: [
      { title: "Quality", description: "Rigorous selection and grading standards for demanding markets." },
      { title: "Traceability", description: "Monitoring of the entire chain, ensuring control and safety." },
      { title: "Food safety", description: "Good production practices and phytosanitary control throughout the chain." },
      { title: "Logistics", description: "Distribution infrastructure connecting growing regions to different markets." },
    ],
    domesticWholesale: "Domestic Wholesale",
    activeExport: "Active Export",
    coldChain: "MARITIME COLD CHAIN",
    regularRoutes: "Regular Routes",
    season: "2025 SEASON",
    shipImageAlt: "Container ship loaded at a port, with cargo cranes",
    certifiedTitle: "Crops approved for foreign trade",
    certifications: [
      { name: "TOMMY / PALMER MANGO", title: "Sizes 6 to 12", detail: "4 kg export box" },
      { name: "PREMIUM TABLE GRAPES", title: "Seedless", detail: "500 g clamshell" },
      { name: "TAHITI LIME", title: "Grading", detail: "4.5 kg box ref." },
    ],
  },
  contact: {
    label: "B2B sales desk",
    title: "Request a Sales Consultation",
    description:
      "Our corporate consultants size loads and prepare tailored quotes for supermarket chains, wholesalers and distribution centers.",
    regions: [
      {
        name: "Northeast",
        cities: "Mossoró (RN), São Francisco Valley (PE/BA), Jaguaribe (CE)",
        products: "Melon, Papaya, Grape, Mango, Passion Fruit",
      },
      {
        name: "Southeast",
        cities: "São Paulo (SP), Minas Gerais (MG), Espírito Santo (ES), Rio de Janeiro (RJ)",
        products: "Lime, Avocado, Papaya, Mango",
      },
      {
        name: "Central-West",
        cities: "Goiás (GO), Mato Grosso (MT)",
        products: "Avocado, Mango",
      },
    ],
    citiesLabel: "Cities:",
    productsLabel: "Products:",
    mapTitle: "Location map of Recife, Pernambuco",
    openMaps: "Open in Maps",
    nameLabel: "Full name",
    namePlaceholder: "Your full name",
    emailLabel: "Business email",
    emailPlaceholder: "example@company.com",
    submit: "Send",
    // Confirmation window shown after "Enviar" (nothing is actually sent or stored)
    successTitle: "Request sent!",
    successThanks: "Thank you",
    successMessage: "Our sales team will contact you shortly at",
    successClose: "Close",
  },
  presence: {
    label: "Global presence & compliance",
    title: "Certified excellence and presence in more than 15 countries.",
    description:
      "We meet the most rigorous technical and sanitary audits in the international market, supplying the largest distribution centers in Europe, North America and the Middle East.",
    indicators: ["COUNTRIES SERVED", "TRACEABILITY", "YEARS OF EXPERIENCE"],
  },
  footer: {
    group: "GROUP",
    hectaresValue: "1,500+",
    hectaresLabel: "Hectares monitored",
    tonsValue: "3,800+",
    tonsLabel: "Tons shipped/month",
    navTitle: "Navigation",
    nav: ["Season Catalog", "Purchase Flow", "Sales Desk"],
    opsTitle: "B2B Operations",
    hours: "Monday to Friday | 7am to 6pm",
    onCall: "24h Logistics Support",
    copyright: "© 2025 Grupo EuroFruit Atacado e Exportação S.A.",
    exclusive: "Exclusive channel for businesses and corporate purchasing.",
  },
};

const es: Dictionary = {
  // Floating button in the bottom-right corner
  backToTop: "Volver al inicio de la página",
  // Browser tab title and search result description
  meta: {
    title: "Grupo EuroFrut",
    description:
      "Frutas seleccionadas del Valle del São Francisco para supermercados, distribuidores e importadores, con trazabilidad y certificación GlobalG.A.P.",
  },
  header: {
    homeAria: "Grupo EuroFrut - página de inicio",
    logoAlt: "Logo Grupo EuroFrut",
    languageAria: "Seleccionar idioma",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    links: ["El grupo", "Productos", "Calidad", "Soy Productor", "Contacto"],
  },
  hero: {
    imageAlt: "Vista aérea de un huerto en el Valle del São Francisco al atardecer",
    badge: "OPERACIÓN CORPORATIVA & REDES GLOBALES",
    titleHighlight: "Frutas seleccionadas",
    titleLine2: "para quien compra",
    titleLine3: "a gran escala.",
    descriptionLine1:
      "Conectamos producción, calidad y distribución para abastecer supermercados,",
    descriptionLine2: "distribuidores y grandes compradores.",
    highlights: [
      { strong: "GlobalG.A.P.", rest: "Certificación" },
      { strong: "+20 Años", rest: "de Tradición" },
      { strong: "Packing House", rest: "Propio" },
    ],
    cta: "VER CATÁLOGO",
    scroll: "DESPLÁCESE PARA EXPLORAR",
  },
  flow: {
    stepLabel: "ETAPA",
    steps: [
      { title: "Productor", description: "Cosecha guiada en el campo" },
      { title: "Originación", description: "Selección y conformidad" },
      { title: "Packing House", description: "Estandarización y embalaje" },
      { title: "Distribución", description: "Cadena de frío y trazabilidad" },
      { title: "Puerto", description: "Exportación marítima" },
      { title: "Mercado", description: "Góndola y mesa del cliente" },
    ],
  },
  timeline: {
    label: "TRAYECTORIA INSTITUCIONAL",
    title: "Del campo a su negocio.",
    description:
      "El Grupo EuroFrut ha consolidado más de dos décadas de experiencia en la cadena de suministro agrícola, conectando productores certificados con la exigente demanda del gran comercio minorista.",
    items: [
      {
        title: "ORIGEN",
        description:
          "Constitución de las empresas Jundal, orientada a la exportación, y EuroFrut, inicialmente dirigida al mercado interno.",
      },
      {
        title: "PRODUCCIÓN Y DISTRIBUCIÓN",
        description:
          "Alianzas en los polos productivos del São Francisco, Sudeste y Nordeste de Brasil.",
      },
      {
        title: "MERCADO NACIONAL",
        description:
          "Ampliación de la red de distribución y consolidación de alianzas con importantes actores del sector.",
      },
      {
        title: "EXPORTACIÓN",
        description:
          "Flotas monitoreadas con atmósfera controlada para un abastecimiento continuo.",
      },
    ],
  },
  standard: {
    label: "Estándar operativo",
    titleStart: "La calidad empieza antes de que la fruta llegue",
    titleEnd: "a su tienda.",
    description:
      "Cada etapa de nuestro proceso está pensada para garantizar que la fruta llegue a su negocio con el estándar que sus clientes esperan.",
    steps: [
      "Selección",
      "Estandarización",
      "Origen",
      "Conservación",
      "Logística",
      "Regularidad",
    ],
  },
  catalog: {
    label: "LÍNEA DE SUMINISTRO",
    badge: "Cosecha Activa",
    title: "Catálogo de frutas",
    filters: ["Todos", "Mercado interno", "Exportación"],
    products: [
      { name: "Mango Palmer / Tommy", imageAlt: "Mangos maduros de cáscara roja y verde, amontonados", detail: "Calibres 6 a 12 | Valle del São Francisco", status: "Disponible" },
      { name: "Uva de Mesa Premium", imageAlt: "Racimos de uva morada apilados", detail: "Clamshell 500 g y Cajas | Petrolina", status: "Disponible" },
      { name: "Maracuyá Ácido", imageAlt: "Maracuyás amarillos de cáscara lisa y brillante", detail: "Clasificación Especial Grande", status: "Disponible" },
      { name: "Aguacate y Avocado Hass", imageAlt: "Aguacates verdes de cáscara brillante, uno junto al otro", detail: "Calibres Comerciales SP / MG", status: "Disponible" },
      { name: "Papaya / Formosa", imageAlt: "Papayas amarillas maduras, algunas envueltas en papel de protección", detail: "Caja Reforzada | ES / RN", status: "Disponible" },
      { name: "Lima Tahití", imageAlt: "Limas Tahití verdes apiladas", detail: "Estándar Exportación y Nacional", status: "Disponible" },
    ],
    quote: "Cotizar",
    searchLabel: "Buscar producto",
    searchPlaceholder: "Buscar producto...",
    clearSearch: "Borrar búsqueda",
    noResults: "No se encontraron productos",
    paginationLabel: "Páginas del catálogo",
    previousPage: "Página anterior",
    nextPage: "Página siguiente",
    pageLabel: "Página",
  },
  export: {
    badge: "Estándar internacional",
    titleLine1: "Frutas brasileñas para el mercado",
    titleLine2: "global",
    group: "GRUPO",
    culturesLabel: "Cultivos de exportación",
    cultures: ["MANGO", "UVA", "MARACUYÁ", "AGUACATE", "PAPAYA", "MELÓN", "LIMA"],
    steps: [
      {
        title: "Origen",
        description:
          "Regiones productoras de Brasil — Valle del São Francisco, Mossoró (RN) y otras áreas estratégicas de fruticultura.",
      },
      {
        title: "Ruta logística",
        description:
          "Empacadora → centro de distribución → puerto → mercados internacionales.",
      },
      {
        title: "Mercados",
        description:
          "Conexión con compradores y distribuidores internacionales a través de una estructura logística consolidada.",
      },
    ],
    advantages: [
      { title: "Calidad", description: "Estándares rigurosos de selección y clasificación para mercados exigentes." },
      { title: "Trazabilidad", description: "Monitoreo de toda la cadena, garantizando control y seguridad." },
      { title: "Inocuidad alimentaria", description: "Buenas prácticas de producción y control fitosanitario en toda la cadena." },
      { title: "Logística", description: "Infraestructura de distribución que conecta regiones productoras con diferentes mercados." },
    ],
    domesticWholesale: "Mayorista Nacional",
    activeExport: "Exportación Activa",
    coldChain: "CADENA DE FRÍO MARÍTIMA",
    regularRoutes: "Rutas Regulares",
    season: "COSECHA 2025",
    shipImageAlt: "Buque portacontenedores cargado en un puerto, con grúas de carga",
    certifiedTitle: "Cultivos homologados para comercio exterior",
    certifications: [
      { name: "MANGO TOMMY / PALMER", title: "Calibres 6 a 12", detail: "Caja de 4 kg para exportación" },
      { name: "UVA DE MESA PREMIUM", title: "Sin Semilla", detail: "Clamshell 500 g" },
      { name: "LIMA TAHITÍ", title: "Clasificación", detail: "Caja 4,5 kg ref." },
    ],
  },
  contact: {
    label: "Mesa comercial B2B",
    title: "Solicite Atención Comercial",
    description:
      "Nuestros consultores corporativos dimensionan cargas y preparan cotizaciones a medida para cadenas de supermercados, mayoristas y centros de distribución.",
    regions: [
      {
        name: "Nordeste",
        cities: "Mossoró (RN), Valle del São Francisco (PE/BA), Jaguaribe (CE)",
        products: "Melón, Papaya, Uva, Mango, Maracuyá",
      },
      {
        name: "Sudeste",
        cities: "São Paulo (SP), Minas Gerais (MG), Espírito Santo (ES), Río de Janeiro (RJ)",
        products: "Lima, Aguacate, Papaya, Mango",
      },
      {
        name: "Centro-Oeste",
        cities: "Goiás (GO), Mato Grosso (MT)",
        products: "Aguacate, Mango",
      },
    ],
    citiesLabel: "Ciudades:",
    productsLabel: "Productos:",
    mapTitle: "Mapa de ubicación de Recife, Pernambuco",
    openMaps: "Abrir en Maps",
    nameLabel: "Nombre completo",
    namePlaceholder: "Su nombre completo",
    emailLabel: "Correo corporativo",
    emailPlaceholder: "ejemplo@empresa.com",
    submit: "Enviar",
    // Confirmation window shown after "Enviar" (nothing is actually sent or stored)
    successTitle: "¡Solicitud enviada!",
    successThanks: "Gracias",
    successMessage: "Nuestro equipo comercial se pondrá en contacto con usted en breve a través del correo",
    successClose: "Cerrar",
  },
  presence: {
    label: "Presencia y conformidad global",
    title: "Certificaciones de excelencia y presencia en más de 15 países.",
    description:
      "Cumplimos con las auditorías técnicas y sanitarias más rigurosas del mercado internacional, abasteciendo a los mayores centros de distribución de Europa, América del Norte y Medio Oriente.",
    indicators: ["PAÍSES ATENDIDOS", "TRAZABILIDAD", "AÑOS DE EXPERIENCIA"],
  },
  footer: {
    group: "GRUPO",
    hectaresValue: "+1.500",
    hectaresLabel: "Hectáreas monitoreadas",
    tonsValue: "+3.800",
    tonsLabel: "Toneladas despachadas/mes",
    navTitle: "Navegación",
    nav: ["Catálogo de Cosecha", "Flujo de Compra", "Mesa Comercial"],
    opsTitle: "Operaciones B2B",
    hours: "Lunes a viernes | de 7:00 a 18:00",
    onCall: "Guardia Logística 24h",
    copyright: "© 2025 Grupo EuroFruit Atacado e Exportação S.A.",
    exclusive: "Canal exclusivo para empresas y compras corporativas.",
  },
};

export const translations: Record<Lang, Dictionary> = { pt, en, es };
