export type ProcedureSource = {
  label: string;
  url: string;
};

export type Procedure = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  overview: string;
  evaluation: string;
  options: string;
  questions: string[];
  image: string;
  imageAlt: string;
  sources: ProcedureSource[];
};

export const procedures: Procedure[] = [
  {
    slug: "cirugia-de-hernias",
    name: "Hernias de la pared abdominal",
    category: "Cirugía general",
    summary: "Hernias inguinales, umbilicales, epigástricas e incisionales.",
    overview:
      "Una hernia ocurre cuando tejido interno sobresale por una zona débil del músculo que lo contiene. Puede aparecer en la ingle, alrededor del ombligo o sobre una cicatriz previa. No todos los bultos son hernias, por eso es importante confirmar la causa.",
    evaluation:
      "La valoración suele comenzar con preguntas sobre el bulto, dolor y cambios al toser o hacer esfuerzo, además de un examen físico. Según el caso, el profesional puede solicitar imágenes.",
    options:
      "La conducta depende del tipo de hernia, síntomas, salud general y riesgos individuales. Puede considerarse seguimiento o reparación quirúrgica; las técnicas abiertas y laparoscópicas se conversan según cada caso.",
    questions: [
      "¿Qué tipo de hernia podría ser y cómo se confirma?",
      "¿Qué opciones son razonables en mi situación?",
      "¿Qué cambios después del procedimiento requieren atención?",
    ],
    image: "/procedures/hernias.jpg",
    imageAlt: "Ilustración de distintas zonas donde pueden aparecer hernias abdominales",
    sources: [
      { label: "MedlinePlus — Hernia", url: "https://medlineplus.gov/hernia.html" },
      {
        label: "NIDDK — Hernia inguinal",
        url: "https://www.niddk.nih.gov/health-information/digestive-diseases/inguinal-hernia",
      },
    ],
  },
  {
    slug: "vesicula-y-calculos",
    name: "Vesícula y cálculos biliares",
    category: "Cirugía digestiva",
    summary: "Información sobre cálculos y opciones para tratar la vesícula.",
    overview:
      "Los cálculos biliares pueden no causar molestias. Cuando bloquean los conductos, pueden provocar episodios de dolor en la parte superior derecha del abdomen. El dolor abdominal puede tener otras causas y requiere valoración.",
    evaluation:
      "El profesional revisará los síntomas y antecedentes; puede recomendar análisis de sangre y ecografía u otros estudios para confirmar el diagnóstico y buscar complicaciones.",
    options:
      "Los cálculos sin síntomas a menudo no necesitan tratamiento. Cuando los cálculos causan episodios o complicaciones, puede considerarse retirar la vesícula (colecistectomía). Con frecuencia se usa laparoscopia; la vía abierta puede ser necesaria en algunas circunstancias. La decisión es individual.",
    questions: [
      "¿Mis síntomas y estudios apuntan a cálculos biliares?",
      "¿Qué beneficios y riesgos tiene cada opción?",
      "¿Qué recuperación y seguimiento se esperan en mi caso?",
    ],
    image: "/procedures/gallstones.jpg",
    imageAlt: "Ilustración de cálculos dentro de la vesícula biliar",
    sources: [
      {
        label: "NIDDK — Síntomas y causas de los cálculos biliares",
        url: "https://www.niddk.nih.gov/health-information/digestive-diseases/gallstones/symptoms-causes",
      },
      {
        label: "NIDDK — Tratamiento de los cálculos biliares",
        url: "https://www.niddk.nih.gov/health-information/digestive-diseases/gallstones/treatment",
      },
    ],
  },
  {
    slug: "salud-digestiva",
    name: "Salud digestiva",
    category: "Consulta y orientación",
    summary: "Orientación sobre molestias digestivas, úlceras y Helicobacter pylori.",
    overview:
      "La gastritis, las úlceras y la infección por Helicobacter pylori son problemas diferentes. Una úlcera es una lesión en el revestimiento del estómago o del duodeno; H. pylori y algunos antiinflamatorios son causas frecuentes. Los síntomas por sí solos no confirman un diagnóstico.",
    evaluation:
      "Según las molestias, el profesional puede revisar medicamentos y antecedentes, pedir pruebas para H. pylori o solicitar otros estudios. El examen indicado depende de cada persona.",
    options:
      "Muchas úlceras se manejan con medicamentos y tratamiento de la causa, no con cirugía. Una intervención puede ser necesaria ante algunas complicaciones, como sangrado u obstrucción, y requiere valoración médica.",
    questions: [
      "¿Qué pruebas ayudarían a encontrar la causa de mis síntomas?",
      "¿Debo revisar los medicamentos que estoy tomando?",
      "¿Qué síntomas requieren atención urgente?",
    ],
    image: "/procedures/digestive.jpg",
    imageAlt: "Ilustración del aparato digestivo y sus órganos principales",
    sources: [
      {
        label: "NIDDK — Úlceras pépticas: definición y datos",
        url: "https://www.niddk.nih.gov/health-information/digestive-diseases/peptic-ulcers-stomach-ulcers/definition-facts",
      },
      {
        label: "NIDDK — Tratamiento de las úlceras pépticas",
        url: "https://www.niddk.nih.gov/health-information/digestive-diseases/peptic-ulcers-stomach-ulcers/treatment",
      },
    ],
  },
  {
    slug: "salud-anorrectal",
    name: "Salud anorrectal",
    category: "Cirugía general",
    summary: "Evaluación de hemorroides, fisura, fístula y quiste pilonidal.",
    overview:
      "El dolor, sangrado, picazón o bulto alrededor del ano pueden deberse a distintas condiciones, como hemorroides, fisuras o fístulas. No conviene asumir que el sangrado es una hemorroide: el diagnóstico depende de una evaluación.",
    evaluation:
      "La consulta puede incluir preguntas sobre síntomas y antecedentes, examen de la zona y, si hace falta, una anoscopia u otra prueba.",
    options:
      "El tratamiento depende de la causa y puede ir desde cambios de hábitos o medicamentos hasta procedimientos. No hay un único tratamiento que sirva para todos los problemas anorrectales.",
    questions: [
      "¿Qué puede estar causando el dolor o sangrado?",
      "¿Qué examen o tratamiento recomienda y por qué?",
      "¿Qué señales justifican atención inmediata?",
    ],
    image: "/procedures/anorectal.jpg",
    imageAlt: "Ilustración médica de hemorroides internas y externas",
    sources: [
      {
        label: "MedlinePlus — Trastornos anales",
        url: "https://medlineplus.gov/analdisorders.html",
      },
      {
        label: "NIDDK — Hemorroides",
        url: "https://www.niddk.nih.gov/health-information/digestive-diseases/hemorrhoids",
      },
    ],
  },
  {
    slug: "tiroides",
    name: "Nódulos y quistes de tiroides",
    category: "Cirugía general",
    summary: "Información para evaluar nódulos, quistes y cambios de la tiroides.",
    overview:
      "Un nódulo tiroideo es un crecimiento en la glándula de la parte anterior del cuello. Muchos no causan síntomas y la mayoría no son cáncer, pero un bulto nuevo o cambios en la voz, respiración o deglución deben evaluarse.",
    evaluation:
      "La evaluación puede incluir examen físico, análisis de hormonas tiroideas, ecografía y, en algunos casos, una biopsia con aguja fina.",
    options:
      "Dependiendo del tamaño, resultados, síntomas y función de la tiroides, el equipo puede recomendar vigilancia, otros tratamientos o cirugía para retirar parte o toda la glándula. No todos los nódulos necesitan una operación.",
    questions: [
      "¿Qué muestran la ecografía y los análisis?",
      "¿Necesito una biopsia o seguimiento?",
      "¿Qué cambios notaré si se recomienda tratarlo?",
    ],
    image: "/procedures/thyroid.jpg",
    imageAlt: "Ilustración de la glándula tiroides en la parte anterior del cuello",
    sources: [
      {
        label: "MedlinePlus — Nódulo tiroideo",
        url: "https://medlineplus.gov/ency/article/007265.htm",
      },
      {
        label: "MedlinePlus — Extirpación de la tiroides",
        url: "https://medlineplus.gov/ency/article/002933.htm",
      },
    ],
  },
  {
    slug: "cicatrices-y-lesiones-de-piel",
    name: "Cicatrices y lesiones de piel",
    category: "Cirugía menor",
    summary: "Queloides, quistes, lipomas y otras lesiones que requieren valoración.",
    overview:
      "Un queloide es una cicatriz elevada; un quiste cutáneo y un lipoma son bultos distintos. Un bulto nuevo no se puede identificar con certeza solo por su aspecto y merece una evaluación, sobre todo si cambia, duele o se inflama.",
    evaluation:
      "El profesional examina la lesión y pregunta cuándo apareció y cómo ha cambiado. A veces se recomiendan imágenes, una biopsia u otro análisis antes de decidir el tratamiento.",
    options:
      "No todas las lesiones necesitan retirarse. Las opciones dependen del diagnóstico y pueden incluir observación, tratamientos locales o extracción; los queloides pueden requerir tratamientos específicos y seguimiento.",
    questions: [
      "¿Qué tipo de lesión parece ser y hace falta confirmarlo?",
      "¿Qué alternativas hay además de retirarla?",
      "¿Existe riesgo de que vuelva a aparecer o deje una cicatriz?",
    ],
    image: "/procedures/keloids.jpg",
    imageAlt: "Ejemplos ilustrados de cicatrices queloides",
    sources: [
      { label: "NHS — Cicatrices queloides", url: "https://www.nhs.uk/conditions/keloid-scars/" },
      { label: "NHS — Quistes cutáneos", url: "https://www.nhs.uk/conditions/skin-cyst/" },
      { label: "NHS — Lipomas", url: "https://www.nhs.uk/conditions/lipoma/" },
    ],
  },
  {
    slug: "cambios-en-la-mama",
    name: "Bultos y cambios en la mama",
    category: "Evaluación quirúrgica",
    summary: "Orientación ante bultos, quistes, lipomas u otros cambios mamarios.",
    overview:
      "Muchos bultos mamarios se deben a afecciones benignas, pero un cambio nuevo debe revisarse con un profesional. La evaluación ayuda a distinguir entre causas que pueden parecerse y definir si hace falta estudiar o tratar el hallazgo.",
    evaluation:
      "Según la edad, el examen y los antecedentes, pueden considerarse imágenes mamarias y, en algunos casos, una biopsia. El profesional explicará qué prueba corresponde y qué busca.",
    options:
      "El manejo depende del resultado: algunos cambios solo requieren seguimiento; otros pueden necesitar tratamiento o una muestra de tejido. No es posible determinar la causa a partir de una ilustración o una autoevaluación.",
    questions: [
      "¿Qué tipo de evaluación corresponde para este cambio?",
      "¿Cuándo estarán los resultados y quién los revisará?",
      "¿Qué cambios debo comunicar sin demora?",
    ],
    image: "/procedures/breast.jpg",
    imageAlt: "Ilustración anatómica de la mama y sus tejidos",
    sources: [
      {
        label: "Instituto Nacional del Cáncer — Bultos y afecciones benignas de la mama",
        url: "https://www.cancer.gov/types/breast/causes-risk-factors/benign-breast-lumps",
      },
    ],
  },
  {
    slug: "miomas-y-quistes-ovaricos",
    name: "Miomas y quistes ováricos",
    category: "Salud ginecológica",
    summary: "Información para conversar sobre miomas, quistes y opciones de evaluación.",
    overview:
      "Los miomas uterinos son crecimientos generalmente benignos y los quistes ováricos son sacos con líquido que suelen ser benignos. Pueden no causar síntomas; el manejo depende de lo que se encuentre, las molestias y los planes personales.",
    evaluation:
      "La consulta puede incluir examen e imágenes, como una ecografía. Para los miomas y los quistes se valoran hallazgos diferentes; los estudios y el seguimiento se individualizan.",
    options:
      "Si no hay síntomas, a veces basta con observar. Si existen molestias, el profesional puede conversar sobre medicamentos u otros tratamientos; la cirugía se considera solo en ciertas situaciones y según los objetivos de cada persona.",
    questions: [
      "¿Qué muestran mis estudios y qué otras pruebas necesito?",
      "¿Es razonable vigilarlo o conviene tratarlo ahora?",
      "¿Cómo influyen mis síntomas y planes de embarazo en las opciones?",
    ],
    image: "/procedures/gynecology.jpg",
    imageAlt: "Ilustración del útero, ovarios y trompas de Falopio",
    sources: [
      { label: "MedlinePlus — Miomas uterinos", url: "https://medlineplus.gov/uterinefibroids.html" },
      { label: "MedlinePlus — Quistes ováricos", url: "https://medlineplus.gov/ovariancysts.html" },
    ],
  },
  {
    slug: "implante-anticonceptivo",
    name: "Implante anticonceptivo",
    category: "Procedimiento ambulatorio",
    summary: "Información sobre colocación y retiro de implantes anticonceptivos.",
    overview:
      "El implante anticonceptivo es una varilla pequeña que personal capacitado coloca bajo la piel del brazo. Es un método hormonal reversible, pero no es adecuado para todas las personas y no protege contra infecciones de transmisión sexual.",
    evaluation:
      "Antes de elegirlo, una consulta permite revisar preferencias, antecedentes, medicamentos y posibles efectos secundarios, y comparar con otros métodos anticonceptivos.",
    options:
      "La colocación y el retiro los realiza personal capacitado. El momento de reemplazo y las instrucciones dependen del producto disponible y de la orientación clínica local.",
    questions: [
      "¿Este método es adecuado para mí y qué alternativas existen?",
      "¿Qué cambios en el sangrado o efectos secundarios puedo esperar?",
      "¿Cuándo debo volver para control, reemplazo o retiro?",
    ],
    image: "/procedures/implant.jpg",
    imageAlt: "Ilustración de un implante anticonceptivo bajo la piel del brazo",
    sources: [
      {
        label: "NHS — Qué es el implante anticonceptivo",
        url: "https://www.nhs.uk/contraception/methods-of-contraception/contraceptive-implant/what-is-it/",
      },
      {
        label: "CDC — Métodos anticonceptivos y elección informada",
        url: "https://www.cdc.gov/contraception/about/index.html",
      },
    ],
  },
  {
    slug: "unas-encarnadas",
    name: "Uñas encarnadas y cuidado del pie",
    category: "Podología",
    summary: "Evaluación de uñas encarnadas, dolor e inflamación alrededor de la uña.",
    overview:
      "Una uña encarnada aparece cuando el borde de la uña crece dentro de la piel. Puede causar dolor, enrojecimiento e hinchazón; la irritación o una infección requieren valoración.",
    evaluation:
      "El profesional examina la uña y la piel. Si el problema es recurrente o empeora, puede valorar retirar solo el borde encarnado; la infección puede requerir otro tratamiento.",
    options:
      "No cortes ni escarbes la parte encarnada por tu cuenta. Si tienes diabetes, mala circulación, pérdida de sensibilidad, infección, dolor intenso o fiebre, busca atención profesional pronto.",
    questions: [
      "¿Hay infección o una causa que haga que vuelva a encarnarse?",
      "¿Qué cuidado es seguro mientras sana?",
      "¿Qué parte de la uña se retiraría y cómo se hará el seguimiento?",
    ],
    image: "/procedures/podiatry.jpg",
    imageAlt: "Ilustración de una uña encarnada con enrojecimiento e inflamación",
    sources: [
      {
        label: "MedlinePlus — Uña encarnada",
        url: "https://medlineplus.gov/ency/article/001237.htm",
      },
    ],
  },
];
