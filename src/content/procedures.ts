export type Procedure = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  overview: string;
  questions: string[];
};

export const procedures: Procedure[] = [
  {
    slug: "cirugia-general",
    name: "Cirugía general",
    category: "Especialidad",
    summary: "Información y orientación sobre distintas intervenciones quirúrgicas.",
    overview:
      "La cirugía general comprende diferentes procedimientos. El equipo médico puede explicar las alternativas disponibles y orientar cada consulta de acuerdo con la valoración profesional.",
    questions: ["Qué alternativas se consideran", "Cómo prepararse para una consulta", "Qué seguimiento podría requerirse"],
  },
  {
    slug: "cirugia-laparoscopica",
    name: "Cirugía laparoscópica",
    category: "Procedimiento",
    summary: "Conoce en qué consiste este abordaje quirúrgico y qué consultar.",
    overview:
      "La laparoscopia es un abordaje que el profesional puede considerar para algunos procedimientos. La conveniencia depende de la valoración médica y de las circunstancias de cada persona.",
    questions: ["Si este abordaje es apropiado para el caso", "Qué opciones existen", "Qué cuidados se indicarían después"],
  },
  {
    slug: "cirugia-de-hernias",
    name: "Cirugía de hernias",
    category: "Procedimiento",
    summary: "Una guía inicial para conversar sobre evaluación y opciones de tratamiento.",
    overview:
      "La evaluación de una hernia y las opciones de tratamiento deben conversarse con un profesional de salud. La decisión y el momento de una posible intervención varían según cada caso.",
    questions: ["Qué evaluación se necesita", "Qué opciones pueden considerarse", "Cuándo consultar nuevamente"],
  },
  {
    slug: "cirugia-bariatrica",
    name: "Cirugía bariátrica",
    category: "Especialidad",
    summary: "Información general para iniciar una conversación con el equipo médico.",
    overview:
      "La cirugía bariátrica requiere una evaluación individual y acompañamiento profesional. Esta ficha es informativa y no determina si una intervención es adecuada para una persona.",
    questions: ["Qué evaluación multidisciplinaria se requiere", "Qué alternativas existen", "Qué seguimiento se recomienda"],
  },
  {
    slug: "traumatologia-y-ortopedia",
    name: "Traumatología y ortopedia",
    category: "Especialidad",
    summary: "Orientación para consultas relacionadas con huesos, articulaciones y movimiento.",
    overview:
      "Las opciones de atención en traumatología y ortopedia dependen de la evaluación clínica. Consulta con un profesional para conocer qué alternativas están disponibles para tu situación.",
    questions: ["Qué estudios podrían ser necesarios", "Qué opciones de tratamiento se consideran", "Qué profesional puede orientar el caso"],
  },
  {
    slug: "ginecologia",
    name: "Ginecología",
    category: "Especialidad",
    summary: "Información para conversar con un profesional sobre salud ginecológica.",
    overview:
      "Cada consulta ginecológica es diferente. Un profesional de salud puede explicar las opciones de evaluación, los procedimientos disponibles y los pasos a seguir.",
    questions: ["Qué información llevar a la consulta", "Qué opciones de evaluación existen", "Cuándo solicitar atención profesional"],
  },
];
