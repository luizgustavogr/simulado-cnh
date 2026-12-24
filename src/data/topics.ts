/** Question topics, with their pages in the national workbook (apostila). */
export const TOPICS = {
  pladv: { name: "Placas de advertência", pages: "65-70" },
  plreg: { name: "Placas de regulamentação", pages: "61-65" },
  plind: { name: "Placas de indicação e serviços", pages: "71-72" },
  marcas: { name: "Marcas no pavimento e sinalização de obras", pages: "72-78" },
  semaf: { name: "Semáforo, agente e hierarquia", pages: "79-80" },
  socorro: { name: "Primeiros socorros", pages: "171-178" },
  sinistro: { name: "Sinistro: sinalizar e acionar socorro", pages: "165-171" },
  alcool: { name: "Álcool, drogas e medicamentos", pages: "15-20 e 161-165" },
  celular: { name: "Celular e distração", pages: "20" },
  crianca: { name: "Cinto, crianças, airbag e apoio de cabeça", pages: "122-131" },
  crime: { name: "Crimes de trânsito", pages: "42-44" },
  pena: { name: "Infrações, pontos, multas e medidas", pages: "37-42" },
  habil: { name: "Habilitação, PPD e categorias", pages: "48-56" },
  doc: { name: "Documentos e transferência do veículo", pages: "45-48" },
  estac: { name: "Parada e estacionamento", pages: "88-91" },
  ultra: { name: "Ultrapassagem, mudança de faixa e conversões", pages: "81-86" },
  pref: { name: "Preferência, cruzamentos e rotatórias", pages: "81-88" },
  moto: { name: "Motociclistas", pages: "97, 111-114 e 131-135" },
  bici: { name: "Ciclistas", pages: "93-97" },
  ped: { name: "Pedestres e pessoas vulneráveis", pages: "24-34 e 97-100" },
  vel: { name: "Velocidade e tipos de via", pages: "13-15, 57-60 e 119-121" },
  emoc: { name: "Sono, cansaço e emoções", pages: "155-161" },
  ambien: { name: "Meio ambiente e economia", pages: "145-152" },
  manut: { name: "Manutenção do veículo", pages: "138-144" },
  defens: { name: "Direção defensiva e condições adversas", pages: "102-118" },
  conviv: { name: "Convivência, Visão Zero e cidadania", pages: "10-12 e 21-24" },
} as const;

export type TopicId = keyof typeof TOPICS;

export const TOPIC_IDS = Object.keys(TOPICS) as TopicId[];

/** Modules of the official question bank, and how many questions of each go in an exam. */
export const MODULES = {
  1: { name: "Placas, Cores e Caminhos", inExam: 8 },
  2: { name: "Escolhas e Consequências", inExam: 4 },
  3: { name: "Na Direção da Segurança", inExam: 13 },
  4: { name: "Cuidar, Agir e Preservar", inExam: 5 },
} as const;

export type ModuleId = keyof typeof MODULES;

export const MODULE_IDS: ModuleId[] = [1, 2, 3, 4];

export const LEVELS = ["Fácil", "Intermediária", "Difícil"] as const;
