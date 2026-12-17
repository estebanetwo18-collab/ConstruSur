/**
 * Proyectos (grid 2×2 + galería).
 * Los valores "Por confirmar" son placeholders: TODO_CONSTRUSUR.
 * Para agregar fotos: optimícelas con `npm run images -- <carpeta>` y
 * agregue la ruta en `fotos`.
 */

export type Proyecto = {
  id: string;
  nombre: string;
  ubicacion: string;
  m2: string;
  plazo: string;
  anio: string;
  /** Etiqueta opcional, p. ej. para proyectos en render 3D. */
  etiqueta?: string;
  /** Datos técnicos adicionales para la ficha (etiqueta, valor). */
  detalles?: [string, string][];
  portada: string;
  fotos: { src: string; alt: string }[];
};

const PC = "Por confirmar";

export const proyectos = {
  eyebrow: "Proyectos",
  titulo: ["Nuestros proyectos,", "en imágenes", "."] as const,
  intro: "Así se ve el nivel de acabado de nuestras obras. Abra un proyecto para recorrer la galería.",
  items: [
    {
      id: "una-planta",
      nombre: "Casa San Ramón",
      ubicacion: "San Ramón, Alajuela",
      m2: "73 m²",
      plazo: "En construcción",
      anio: "2026",
      etiqueta: "Diseño 3D · obra en curso",
      detalles: [
        ["Paredes", "Block clase A"],
        ["Estructura", "Columnas de concreto"],
        ["Fundación", "Placa flotante"],
      ],
      portada: "/img/proyectos/una-planta-fachada-acceso.webp",
      fotos: [
        { src: "/img/proyectos/una-planta-fachada-acceso.webp", alt: "Render de la fachada con acceso principal" },
        { src: "/img/proyectos/una-planta-fachada-lateral.webp", alt: "Render de la fachada lateral con techo a un agua" },
        { src: "/img/proyectos/una-planta-sala-cocina.webp", alt: "Render de la sala, comedor y cocina integrados" },
        { src: "/img/proyectos/una-planta-comedor.webp", alt: "Render del comedor con puerta corrediza al jardín" },
        { src: "/img/proyectos/una-planta-dormitorio-principal.webp", alt: "Render del dormitorio principal" },
        { src: "/img/proyectos/una-planta-dormitorio.webp", alt: "Render del dormitorio secundario" },
        { src: "/img/proyectos/una-planta-bano.webp", alt: "Render del baño con ducha de vidrio" },
        { src: "/img/proyectos/una-planta-pilas.webp", alt: "Render del área de pilas techada" },
      ],
    },
    {
      id: "essential",
      nombre: "Residencia Santo Domingo",
      ubicacion: "Santo Domingo de Heredia", // TODO_CONSTRUSUR: confirmar
      m2: PC,
      plazo: PC,
      anio: PC,
      portada: "/img/proyectos/essential-fachada-atardecer.webp",
      fotos: [
        { src: "/img/proyectos/essential-fachada-atardecer.webp", alt: "Fachada al atardecer" },
        { src: "/img/proyectos/essential-fachada-frontal.webp", alt: "Fachada frontal" },
        { src: "/img/proyectos/essential-exterior.webp", alt: "Exterior y jardín" },
        { src: "/img/proyectos/essential-sala.webp", alt: "Sala" },
        { src: "/img/proyectos/essential-bano.webp", alt: "Baño" },
      ],
    },
    {
      id: "prestige",
      nombre: "Residencia Sabanilla",
      ubicacion: "Sabanilla de Montes de Oca", // TODO_CONSTRUSUR: confirmar
      m2: PC,
      plazo: PC,
      anio: PC,
      portada: "/img/proyectos/prestige-exterior-piscina.webp",
      fotos: [
        { src: "/img/proyectos/prestige-exterior-piscina.webp", alt: "Exterior con piscina" },
        { src: "/img/proyectos/prestige-sala.webp", alt: "Sala" },
        { src: "/img/proyectos/prestige-dormitorio.webp", alt: "Dormitorio" },
        { src: "/img/proyectos/prestige-bano.webp", alt: "Baño" },
      ],
    },
    {
      id: "prime",
      nombre: "Residencia GAM",
      ubicacion: "Gran Área Metropolitana", // TODO_CONSTRUSUR: confirmar
      m2: PC,
      plazo: PC,
      anio: PC,
      portada: "/img/proyectos/prime-exterior-piscina.webp",
      fotos: [
        { src: "/img/proyectos/prime-exterior-piscina.webp", alt: "Exterior con piscina" },
        { src: "/img/proyectos/prime-terraza.webp", alt: "Terraza" },
        { src: "/img/proyectos/prime-cocina.webp", alt: "Cocina" },
        { src: "/img/proyectos/prime-dormitorio.webp", alt: "Dormitorio" },
        { src: "/img/proyectos/prime-bano.webp", alt: "Baño" },
      ],
    },
  ] satisfies Proyecto[],
};
