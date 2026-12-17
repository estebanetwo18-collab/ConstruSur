/**
 * Preguntas frecuentes. También alimentan el schema FAQPage.
 * Las respuestas no incluyen cifras: los montos se confirman en el anteproyecto.
 */
export const faq = {
  eyebrow: "Preguntas frecuentes",
  titulo: ["Lo que nos preguntan", "antes de construir", "."] as const,
  items: [
    {
      q: "¿Cuánto cuesta construir por metro cuadrado?",
      a: "Depende del tipo de obra (nueva o remodelación), del terreno y de los acabados. En nuestro cotizador puede obtener un rango referencial en segundos; el precio final se confirma en el anteproyecto, con un presupuesto detallado por partida.",
    },
    {
      q: "¿Qué incluye el precio de una obra?",
      a: "Cada presupuesto se arma por partida: estructura, paredes, pisos, baños, cocina, electricidad, ventanería, cielos, pintura y exteriores, con los acabados que usted elija. Todo queda detallado en el anteproyecto antes de firmar.",
    },
    {
      q: "¿Cuánto tarda una obra?",
      a: "El plazo depende del tamaño y la complejidad del proyecto. Queda definido en el contrato con un cronograma por hitos verificables, y usted recibe un reporte de avance cada semana.",
    },
    {
      q: "¿Se encargan de los permisos del CFIA y la municipalidad?",
      a: "Sí. Como parte del servicio de diseño y consultoría preparamos los planos y le acompañamos en el registro ante el CFIA, el permiso de construcción municipal y la póliza del INS. Los montos de esos pagos los define cada institución; el del CFIA se calcula según su tasación.",
    },
    {
      q: "¿Cuáles son las formas de pago?",
      a: "Los pagos se realizan por hitos de avance definidos en el contrato, de modo que usted paga conforme la obra avanza. En el cotizador puede consultar la estructura de hitos.",
    },
    {
      q: "¿Trabajan fuera de la Gran Área Metropolitana?",
      a: "Nuestra base de operación es la GAM. Valoramos proyectos fuera de ella caso por caso; escríbanos con la ubicación del lote y le respondemos.",
    },
  ],
};
