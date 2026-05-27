export type Provider = {
  id: string;
  name: string;
  type: "professional" | "center";
  zone: string;
  modality: "online" | "presencial" | "hibrida";
  cost: "gratuito" | "bajo costo" | "privado";
  specialty: string;
  description: string;
};

export const providers: Provider[] = [
  {
    id: "ana-silva",
    name: "Ana Silva",
    type: "professional",
    zone: "Porto",
    modality: "online",
    cost: "bajo costo",
    specialty: "Ansiedad",
    description:
      "Psicóloga ficticia especializada en ansiedad, estrés y acompañamiento emocional.",
  },
  {
    id: "centro-escucha-lisboa",
    name: "Centro Escucha Lisboa",
    type: "center",
    zone: "Lisboa",
    modality: "presencial",
    cost: "gratuito",
    specialty: "Apoyo emocional",
    description:
      "Centro ficticio de primera escucha para personas que buscan orientación inicial.",
  },
  {
    id: "marta-gomez",
    name: "Marta Gómez",
    type: "professional",
    zone: "Online",
    modality: "online",
    cost: "privado",
    specialty: "Autoestima",
    description:
      "Terapeuta ficticia enfocada en autoestima, vínculos y procesos personales.",
  },
  {
    id: "espacio-calma",
    name: "Espacio Calma",
    type: "center",
    zone: "Braga",
    modality: "hibrida",
    cost: "bajo costo",
    specialty: "Estrés",
    description:
      "Espacio ficticio de atención psicológica accesible con modalidad online y presencial.",
  },
  {
    id: "lucia-fernandez",
    name: "Lucía Fernández",
    type: "professional",
    zone: "Coimbra",
    modality: "presencial",
    cost: "privado",
    specialty: "Depresión",
    description:
      "Psicóloga ficticia especializada en acompañamiento de procesos de tristeza y depresión.",
  },
  {
    id: "rede-apoyo-online",
    name: "Rede Apoyo Online",
    type: "center",
    zone: "Online",
    modality: "online",
    cost: "gratuito",
    specialty: "Primera escucha",
    description:
      "Red ficticia de apoyo inicial para personas que necesitan hablar con alguien.",
  },
  {
    id: "sofia-martins",
    name: "Sofía Martins",
    type: "professional",
    zone: "Aveiro",
    modality: "hibrida",
    cost: "bajo costo",
    specialty: "Migración",
    description:
      "Profesional ficticia enfocada en procesos migratorios, adaptación y soledad.",
  },
  {
    id: "centro-norte-bienestar",
    name: "Centro Norte Bienestar",
    type: "center",
    zone: "Porto",
    modality: "presencial",
    cost: "bajo costo",
    specialty: "Terapia familiar",
    description:
      "Centro ficticio de apoyo psicológico para personas, parejas y familias.",
  },
];