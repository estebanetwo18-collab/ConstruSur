/** Servicios (tabs de la home). */

export type ServicioIcon = "nueva" | "remodelacion" | "ampliacion" | "diseno" | "llave";

export const servicios = {
  eyebrow: "Servicios",
  titulo: ["Lo que construimos,", "con un mismo estándar", "."] as const,
  intro:
    "Cada proyecto se diseña a la medida de su presupuesto. La responsabilidad de nuestro equipo y el estándar de obra son siempre los mismos.",
  items: [
    {
      id: "nueva",
      icon: "nueva" as ServicioIcon,
      titulo: "Construcción nueva",
      texto: "Su casa desde cero, sin atajos en materiales ni estructura.",
      img: "/img/proyectos/essential-fachada-frontal.webp",
      tipo: "nueva" as "nueva" | "remodelacion" | null,
    },
    {
      id: "remodelacion",
      icon: "remodelacion" as ServicioIcon,
      titulo: "Remodelación",
      texto: "Renovamos su casa con el mismo orden de una obra nueva.",
      img: "/img/obra/carpintero.webp",
      tipo: "remodelacion" as "nueva" | "remodelacion" | null,
    },
    {
      id: "ampliacion",
      icon: "ampliacion" as ServicioIcon,
      titulo: "Ampliación",
      texto: "Más espacio para su familia, integrado a lo que ya tiene.",
      img: "/img/proyectos/prestige-exterior-piscina.webp",
      tipo: "remodelacion" as "nueva" | "remodelacion" | null,
    },
    {
      id: "diseno",
      icon: "diseno" as ServicioIcon,
      titulo: "Diseño y consultoría",
      texto: "Anteproyecto, planos y dirección técnica con números reales.",
      img: "/img/obra/planos.webp",
      tipo: null as "nueva" | "remodelacion" | null,
    },
    {
      id: "llave",
      icon: "llave" as ServicioIcon,
      titulo: "Llave en mano",
      texto: "Nos encargamos de todo: usted recibe su casa lista para habitar.",
      img: "/img/proyectos/prime-cocina.webp",
      tipo: "nueva" as "nueva" | "remodelacion" | null,
    },
  ],
};
