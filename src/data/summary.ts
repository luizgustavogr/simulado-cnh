export interface SummaryBlock {
  title: string;
  facts: { label: string; value: string }[];
}

export const SUMMARY: SummaryBlock[] = [
  {
    title: "Pontos e suspensão",
    facts: [
      { label: "Leve / média / grave / gravíssima", value: "3 / 4 / 5 / 7 pontos" },
      { label: "Suspensão em 12 meses", value: "20 pts (2+ gravíssimas), 30 (1), 40 (nenhuma)" },
      { label: "Prazo da suspensão por pontos", value: "6 meses a 1 ano (reincidência 8 meses a 2 anos)" },
      { label: "Advertência por escrito", value: "leve ou média, sem infração nos últimos 12 meses" },
      { label: "Cassação", value: "dirigir suspenso, reincidir em racha, álcool etc.; reabilitação após 2 anos" },
    ],
  },
  {
    title: "Álcool",
    facts: [
      { label: "Qualquer concentração", value: "gravíssima, multa x10, suspensão 12 meses" },
      { label: "Bafômetro 0,05 a 0,33 mg/L", value: "infração administrativa" },
      { label: "A partir de 0,34 mg/L (0,3 + margem)", value: "crime: detenção de 6 meses a 3 anos" },
      { label: "Recusar o teste", value: "mesmas sanções administrativas" },
      { label: "Com PPD", value: "a permissão é cancelada" },
    ],
  },
  {
    title: "Habilitação",
    facts: [
      { label: "PPD", value: "vale 1 ano; não pode grave, gravíssima nem média repetida" },
      { label: "Exame médico", value: "10 anos (<50), 5 anos (50 a 69), 3 anos (70+)" },
      { label: "Categoria B", value: "até 3.500 kg e 8 lugares além do motorista" },
      { label: "Requisitos C / D / E", value: "C: 1 ano na B · D: 21 anos e 2 anos na B ou 1 na C · E: 21 anos e 1 ano na C" },
      { label: "Toxicológico", value: "C, D e E" },
      { label: "CNH vencida há mais de 30 dias", value: "gravíssima" },
    ],
  },
  {
    title: "Veículo e documentos",
    facts: [
      { label: "Transferência (comprador)", value: "30 dias" },
      { label: "Comunicação de venda (vendedor)", value: "60 dias" },
      { label: "Endereço no mesmo município", value: "30 dias" },
      { label: "Sem CRLV", value: "leve, retenção até apresentar" },
      { label: "Coleção", value: "mais de 30 anos, 70% original" },
    ],
  },
  {
    title: "Direção defensiva",
    facts: [
      { label: "5 elementos", value: "conhecimento, atenção, previsão, decisão, habilidade" },
      { label: "Distância de parada", value: "reação (~1 s) + frenagem" },
      { label: "Seguimento", value: "regra dos 2 segundos" },
      { label: "6 condições adversas", value: "luz, tempo, via, tráfego, veículo, condutor" },
      { label: "Descanso", value: "20 a 30 min a cada 2 h ou 200 km" },
    ],
  },
  {
    title: "Crianças e equipamentos",
    facts: [
      { label: "Bebê conforto", value: "até 1 ano ou 13 kg" },
      { label: "Cadeirinha", value: "1 a 4 anos (9 a 18 kg)" },
      { label: "Assento de elevação", value: "até 1,45 m: 4 a 7,5 anos na apostila, 4 a 10 anos no banco oficial" },
      { label: "Banco de trás", value: "menores de 10 anos com menos de 1,45 m" },
      { label: "Ativa x passiva", value: "ABS/freio/pneu evitam; cinto/airbag/encosto protegem" },
    ],
  },
  {
    title: "Primeiros socorros",
    facts: [
      { label: "Ordem", value: "segurança da cena → sinalizar → ligar → cuidar da vítima" },
      { label: "Triângulo", value: "mínimo 30 m; ~1 passo por km/h; dobre à noite ou com chuva" },
      { label: "Telefones", value: "SAMU 192 · Bombeiros 193 · PM 190 · PRF 191" },
      { label: "Nunca", value: "tirar capacete, dar água, mover a vítima sem risco iminente" },
      { label: "Queimadura", value: "água fria corrente, sem gelo, sem estourar bolhas" },
      { label: "Hemorragia", value: "pressão direta; não troque o pano encharcado" },
    ],
  },
  {
    title: "Crimes (CTB)",
    facts: [
      { label: "Homicídio culposo", value: "2 a 4 anos; aumenta 1/3 à metade sem CNH, na faixa, sem socorro" },
      { label: "Lesão culposa", value: "6 meses a 2 anos" },
      { label: "Omissão de socorro", value: "6 meses a 1 ano, mesmo que outro socorra" },
      { label: "Embriaguez", value: "6 meses a 3 anos" },
      { label: "Quem socorre", value: "não tem prisão em flagrante nem fiança" },
    ],
  },
  {
    title: "Gravíssimas (7 pontos)",
    facts: [
      { label: "Avançar o sinal vermelho ou não parar no Pare", value: "gravíssima" },
      { label: "Manusear o celular", value: "gravíssima" },
      { label: "Transitar pelo acostamento", value: "gravíssima, multa x3" },
      { label: "Mais de 50% acima do limite", value: "gravíssima, multa x3 e suspensão" },
      { label: "Vaga de idoso ou PcD sem credencial", value: "gravíssima" },
      { label: "Criança sem cadeirinha", value: "gravíssima, com retenção" },
      { label: "Moto sem capacete", value: "gravíssima, com suspensão" },
      { label: "Não dar passagem à emergência", value: "gravíssima" },
      { label: "Ameaçar pedestres", value: "gravíssima, com suspensão" },
      { label: "Veículo não licenciado", value: "gravíssima" },
      { label: "Faixa exclusiva de ônibus", value: "gravíssima" },
      { label: "Contramão em via de sentido único", value: "gravíssima" },
    ],
  },
  {
    title: "Graves (5 pontos)",
    facts: [
      { label: "Sem cinto, em qualquer banco", value: "grave" },
      { label: "Não dar seta", value: "grave" },
      { label: "Estacionar na calçada ou ciclovia", value: "grave" },
      { label: "Fila dupla", value: "grave" },
      { label: "Desobedecer o agente", value: "grave" },
      { label: "Som alto que perturba", value: "grave" },
      { label: "Escapamento barulhento e fumaça preta", value: "grave" },
      { label: "Contramão em via de duplo sentido", value: "grave" },
    ],
  },
  {
    title: "Médias e leves (4 e 3 pontos)",
    facts: [
      { label: "Farol queimado", value: "média" },
      { label: "Viseira do capacete levantada", value: "média" },
      { label: "Jogar lixo pela janela", value: "média" },
      { label: "Até 20% acima do limite", value: "média" },
      { label: "Estacionar na contramão", value: "média" },
      { label: "Estacionar a menos de 5 m da esquina", value: "média" },
      { label: "Não transferir em 30 dias", value: "média" },
      { label: "Jogar água da poça", value: "média" },
      { label: "Buzina prolongada ou fora de hora", value: "leve" },
      { label: "Estacionar a 50 cm até 1 m da guia", value: "leve (mais de 1 m é grave)" },
    ],
  },
  {
    title: "Pegadinhas do banco oficial",
    facts: [
      { label: "Agente manda parar e o sinal está verde", value: "pare: agente > semáforo > placas" },
      { label: "Ultrapassar ciclista", value: "1,5 m de distância lateral" },
      { label: "Garupa de moto", value: "só a partir de 10 anos" },
      { label: "Buzina proibida na cidade", value: "das 22h às 6h" },
      { label: "Cochilo de 4 s a 80 km/h", value: "quase 100 m sem controle" },
      { label: "Celular por 5 s a 70 km/h", value: "cerca de 97 m às cegas" },
      { label: "Pagar a multa antes", value: "até 40% de desconto" },
      { label: "Cabo elétrico sobre o carro", value: "fique dentro, sem tocar no metal, e ligue 193" },
      { label: "Sangramento no nariz", value: "cabeça levemente para a frente e comprimir" },
      { label: "Rodízio dos pneus", value: "a cada 10 mil km" },
    ],
  },
];

export const FLASHCARDS = SUMMARY.flatMap((block) =>
  block.facts.map((f) => ({ front: `${block.title}: ${f.label}`, back: f.value })),
);
