import type {
  Collection,
  InventoryItem,
  Product,
  Supplier,
} from "../types";

export const collections: Collection[] = [
  {
    handle: "organizacion",
    title: "Organización",
    description: "Soluciones para que cada cosa tenga su lugar.",
    image: "/photos/living-luminoso.jpg",
  },
  {
    handle: "cocina",
    title: "Cocina",
    description: "Orden y calidez para el corazón de la casa.",
    image: "/photos/cocina.jpg",
  },
  {
    handle: "mascotas",
    title: "Mascotas",
    description: "Para que ellos también vivan mejor en casa.",
    image: "/photos/gato.jpg",
  },
];

const suppliers: Record<string, Supplier> = {
  yiwu: { name: "Yiwu Homeware Co.", country: "China" },
  guangzhou: { name: "Guangzhou Smart Living Ltd.", country: "China" },
  ningbo: { name: "Ningbo Pet Supplies Co.", country: "China" },
};

type CatalogEntry = {
  product: Product;
  inventory: Omit<
    InventoryItem,
    "productId" | "handle" | "title" | "sku" | "price"
  >;
};

function money(amount: number) {
  return { amount, currencyCode: "CLP" as const };
}

const entries: CatalogEntry[] = [
  {
    product: {
      id: "prod-001",
      handle: "organizador-giratorio-especias",
      title: "Organizador giratorio de especias",
      shortDescription:
        "Base giratoria 360° que ordena hasta 20 frascos en un solo movimiento.",
      description:
        "Deja de revolver el mueble buscando el orégano. Este organizador de base giratoria pone tus condimentos a la vista y al alcance, con un giro suave y silencioso. Fabricado en acero con terminación mate y base antideslizante, resiste el uso diario de una cocina real.",
      highlights: [
        "Gira 360° con una sola mano",
        "Capacidad para 20 frascos estándar",
        "Acero con terminación mate, fácil de limpiar",
        "Base antideslizante que cuida tus muebles",
      ],
      collectionHandle: "cocina",
      tags: ["cocina", "orden", "destacado"],
      images: [
        {
          url: "/photos/especias.jpg",
          altText: "Especias y condimentos ordenados sobre mesa de cocina",
        },
        {
          url: "/photos/cocina.jpg",
          altText: "Cocina moderna luminosa donde vive el organizador",
        },
      ],
      variants: [
        {
          id: "var-001",
          title: "Único",
          sku: "UMB-COC-001",
          price: money(14990),
          availableForSale: true,
        },
      ],
      featured: true,
      availability: "disponible",
      rating: { value: 4.8, count: 126 },
    },
    inventory: {
      stock: 42,
      criticalThreshold: 10,
      costPerUnit: money(4200),
      supplier: suppliers.yiwu,
    },
  },
  {
    product: {
      id: "prod-002",
      handle: "set-organizadores-closet",
      title: "Set 6 organizadores de clóset plegables",
      shortDescription:
        "Seis cajas plegables de tela premium que transforman cualquier clóset.",
      description:
        "Un clóset ordenado cambia la mañana entera. Este set de seis organizadores plegables en tela con estructura reforzada separa ropa, accesorios y ropa de cama en compartimentos que se ven bien incluso con la puerta abierta. Cuando no los usas, se pliegan y desaparecen.",
      highlights: [
        "6 tamaños combinables entre sí",
        "Tela premium con estructura reforzada",
        "Se pliegan completamente para guardar",
        "Ventana transparente para ver el contenido",
      ],
      collectionHandle: "organizacion",
      tags: ["closet", "orden", "destacado"],
      images: [
        {
          url: "/photos/closet-poleras.jpg",
          altText: "Clóset con ropa ordenada en colgadores",
        },
        {
          url: "/photos/doblar-ropa.jpg",
          altText: "Ropa doblada y clasificada lista para organizar",
        },
      ],
      variants: [
        {
          id: "var-002",
          title: "Set de 6",
          sku: "UMB-ORG-002",
          price: money(18990),
          availableForSale: true,
        },
      ],
      featured: true,
      availability: "disponible",
      rating: { value: 4.7, count: 89 },
    },
    inventory: {
      stock: 7,
      criticalThreshold: 10,
      costPerUnit: money(5900),
      supplier: suppliers.yiwu,
    },
  },
  {
    product: {
      id: "prod-003",
      handle: "dispensador-mascotas",
      title: "Dispensador de agua y comida para mascotas",
      shortDescription:
        "Estación 2 en 1 con depósito de gravedad que mantiene agua y comida siempre disponibles.",
      description:
        "Para regalones que comen a su hora aunque tú llegues tarde. Esta estación 2 en 1 usa depósitos por gravedad que rellenan el plato automáticamente, con base elevada ergonómica y materiales aptos para alimentos. Se desarma completa para lavar en un minuto.",
      highlights: [
        "Depósitos de 2,5 L de agua y 1,5 kg de comida",
        "Base elevada que cuida la postura de tu mascota",
        "Materiales libres de BPA, aptos para alimentos",
        "Desmontable para lavado rápido",
      ],
      collectionHandle: "mascotas",
      tags: ["mascotas", "destacado"],
      images: [
        {
          url: "/photos/perros.jpg",
          altText: "Dos perros felices corriendo al atardecer",
        },
        {
          url: "/photos/gato.jpg",
          altText: "Gato relajado en casa",
        },
      ],
      variants: [
        {
          id: "var-003",
          title: "Único",
          sku: "UMB-PET-003",
          price: money(21990),
          availableForSale: true,
        },
      ],
      featured: true,
      availability: "disponible",
      rating: { value: 4.9, count: 203 },
    },
    inventory: {
      stock: 26,
      criticalThreshold: 8,
      costPerUnit: money(7100),
      supplier: suppliers.ningbo,
    },
  },
  {
    product: {
      id: "prod-004",
      handle: "cajonera-apilable-transparente",
      title: "Cajonera apilable transparente",
      shortDescription:
        "Módulos transparentes apilables que convierten cualquier rincón en almacenaje.",
      description:
        "El almacenaje que crece contigo. Cada módulo es un cajón transparente de apertura frontal que se apila de forma estable, para armar la torre que tu espacio necesite: cosméticos, herramientas, juguetes o despensa. Ves todo sin abrir nada. Se agotó en su primera importación — déjanos tu correo y te avisamos apenas vuelva.",
      highlights: [
        "Apilables de forma estable y segura",
        "Apertura frontal tipo cajón",
        "Plástico transparente de alta resistencia",
        "Compatible con todos los módulos de la línea",
      ],
      collectionHandle: "organizacion",
      tags: ["orden", "almacenaje"],
      images: [
        {
          url: "/photos/dormitorio.jpg",
          altText: "Dormitorio elegante y ordenado",
        },
        {
          url: "/photos/bano.jpg",
          altText: "Baño moderno con almacenaje impecable",
        },
      ],
      variants: [
        {
          id: "var-004",
          title: "Módulo individual",
          sku: "UMB-ORG-004",
          price: money(12990),
          availableForSale: false,
        },
      ],
      featured: false,
      availability: "agotado",
      rating: { value: 4.6, count: 54 },
    },
    inventory: {
      stock: 0,
      criticalThreshold: 12,
      costPerUnit: money(3800),
      supplier: suppliers.guangzhou,
    },
  },
  {
    product: {
      id: "prod-005",
      handle: "difusor-aromatico-madera",
      title: "Difusor aromático de madera",
      shortDescription:
        "Difusor ultrasónico con cuerpo de madera y luz cálida regulable.",
      description:
        "El punto de calma de la casa. Difusor ultrasónico silencioso con cuerpo de madera natural y luz ámbar regulable, que transforma cualquier pieza en un espacio para respirar. Próximamente en Umbral: déjanos tu interés y te avisamos primero.",
      highlights: [
        "Cuerpo de madera natural, cada unidad es única",
        "Ultrasónico: vapor frío y silencioso",
        "Luz cálida regulable en intensidad",
        "Apagado automático al agotar el agua",
      ],
      collectionHandle: "organizacion",
      tags: ["proximamente", "bienestar"],
      images: [
        {
          url: "/photos/aceite-esencial.jpg",
          altText: "Aceite esencial en frasco ámbar con luz cálida",
        },
        {
          url: "/photos/living-beige.jpg",
          altText: "Living cálido donde luce el difusor",
        },
      ],
      variants: [
        {
          id: "var-005",
          title: "Único",
          sku: "UMB-HOG-005",
          price: money(24990),
          availableForSale: false,
        },
      ],
      featured: false,
      availability: "proximamente",
      rating: null,
    },
    inventory: {
      stock: 0,
      criticalThreshold: 0,
      costPerUnit: money(8600),
      supplier: suppliers.guangzhou,
    },
  },
  {
    product: {
      id: "prod-006",
      handle: "soporte-magnetico-cuchillos-acacia",
      title: "Barra magnética de acacia para cuchillos",
      shortDescription:
        "Barra de madera de acacia con imanes ocultos que exhibe tus cuchillos como en cocina profesional.",
      description:
        "Libera el mesón y luce tus cuchillos. Barra de madera de acacia con imanes de neodimio ocultos, que sostiene firme desde un pelador hasta un cuchillo de chef. Instalación limpia con soporte oculto. Próximamente en Umbral: déjanos tu interés y te avisamos primero.",
      highlights: [
        "Madera de acacia con veta natural",
        "Imanes de neodimio ocultos de alta retención",
        "45 cm: hasta 7 cuchillos",
        "Instalación con fijaciones ocultas incluidas",
      ],
      collectionHandle: "cocina",
      tags: ["proximamente", "cocina"],
      images: [
        {
          url: "/photos/tabla-cocina.jpg",
          altText: "Tabla de cocina con cuchillo e ingredientes frescos",
        },
        {
          url: "/photos/cocina.jpg",
          altText: "Cocina moderna donde se instala la barra",
        },
      ],
      variants: [
        {
          id: "var-006",
          title: "45 cm",
          sku: "UMB-COC-006",
          price: money(16990),
          availableForSale: false,
        },
      ],
      featured: false,
      availability: "proximamente",
      rating: null,
    },
    inventory: {
      stock: 0,
      criticalThreshold: 0,
      costPerUnit: money(5200),
      supplier: suppliers.yiwu,
    },
  },
];

export const products: Product[] = entries.map((e) => e.product);

export const inventory: InventoryItem[] = entries.map((e) => ({
  productId: e.product.id,
  handle: e.product.handle,
  title: e.product.title,
  sku: e.product.variants[0].sku,
  price: e.product.variants[0].price,
  ...e.inventory,
}));
