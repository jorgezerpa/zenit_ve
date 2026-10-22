interface Product {
  id: string;
  title: string;
  price: number;
  description: string[];
  images: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "6",
    title: "Barra 2 en 1 dominadas y paralelas",
    price: 105,
    description: [
      "Incluye kit de instalación completo (chazos y tornillos)",
      "Diseño multifuncional 2 en 1 para dominadas y paralelas",
      "Pintura electrostática resistente a la intemperie",
      "Agarres ergonómicos de alta densidad antideslizantes",
      "Capacidad de soporte recomendada hasta 200 kg"
    ],
    images: ["/images/img-6.png", "/images/measures-6.png"]
  },
  {
    id: "1",
    title: "Barra de dominadas para puerta",
    price: 50,
    description: [
      "Incluye kit de instalación",
      "Ideal para marcos de puerta estándar",
      "Fácil de montar y desmontar sin dañar las paredes",
      "Soporta entrenamientos intensivos de calistenia",
      "Estructura liviana y altamente portátil"
    ],
    images: ["/images/img-1.png", "/images/measures-1.png"]
  },
  {
    id: "4",
    title: "Barras paralelas",
    price: 130,
    description: [
      "Diseño autoportante para entrenamiento de piso",
      "Ideal para fondos, planche, L-sit y flexiones",
      "Base de gran estabilidad con topes antideslizantes",
      "Estructura reforzada de tubos de hierro al carbono"
    ],
    images: ["/images/img-4.png", "/images/measures-4.png"]
  },
  {
    id: "2",
    title: "Barra de dominadas para pared",
    price: 85,
    description: [
      "Incluye kit de instalación de alta resistencia",
      "Anclaje directo a pared sólida de concreto o ladrillo",
      "Múltiples agarres (prono, supino y neutro)",
      "Construcción rígida antidesgaste para años de uso"
    ],
    images: ["/images/img-2.png", "/images/measures-2.png"]
  },
  {
    id: "5",
    title: "Barras paralelas para pared",
    price: 80,
    description: [
      "Incluye kit de instalación",
      "Fijación en pared para ahorro de espacio",
      "Acolchado de soporte para comodidad en los antebrazos",
      "Ideal para elevaciones de piernas y fondos de tríceps"
    ],
    images: ["/images/img-5.png", "/images/measures-5.png"]
  },
  {
    id: "3",
    title: "Estación de dominadas",
    price: 220,
    description: [
      "Estación integral multipropósito para calistenia",
      "No requiere perforaciones en la pared",
      "Altura ajustable para adaptarse a diferentes estaturas",
      "Estructura robusta de alta capacidad para uso profesional"
    ],
    images: ["/images/img-3.png", "/images/measures-3.png"]
  }
];