// Dados confirmados em 2026-12-12 no perfil oficial do Instagram
// @beautique.esteticaehair (bio e links da bio).
// O handle antigo @danielesilva.beautycenter nao retornou perfil na consulta.
// Logo oficial enviada pela Li em 2026-12-12 (lib/logo.js).
// Horario, precos e lista completa de procedimentos
// NAO foram confirmados: nao inventar aqui.

export const BUSINESS = {
  name: "Beautique",
  fullName: "Beautique Estética & Hair",
  city: "Itapeva/SP",
  tagline: "A sua melhor experiência estética",
  address: "R. Érico Pimentel Dias, 187, 1º andar, Itapeva/SP",
  phoneDisplay: "(15) 99777-1757",
  // Confirmado: link "Contato" da bio do Instagram aponta para este wa.me
  whatsapp: "5515997771757",
  instagramHandle: "@beautique.esteticaehair",
  instagramUrl: "https://www.instagram.com/beautique.esteticaehair/",
  hoursNote: "Horário de funcionamento a confirmar",
};

export function whatsappLink(message) {
  const text = encodeURIComponent(
    message || "Oi, tudo bem? Vi a prévia do site da Beautique e queria saber mais sobre os serviços."
  );
  return `https://wa.me/${BUSINESS.whatsapp}?text=${text}`;
}

export const NAV = [
  { label: "Início", href: "/" },
  { label: "Serviços", href: "/servicos" },
  { label: "Dia da Noiva", href: "/dia-da-noiva" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

// Categorias confirmadas na bio oficial. Procedimentos especificos,
// duracao e valores ficam para confirmar com a Beautique.
export const SERVICES = [
  {
    id: "estetica-facial",
    number: "01",
    title: "Estética facial",
    short: "Cuidado com a pele em um espaço feito para você relaxar e se olhar com carinho.",
    detail:
      "A Beautique trabalha com estética facial em Itapeva. A lista completa de procedimentos, indicações e valores é confirmada direto com a equipe, pelo WhatsApp.",
    points: ["Atendimento com agendamento", "Avaliação do que a sua pele precisa", "Procedimentos e valores a confirmar"],
  },
  {
    id: "estetica-corporal",
    number: "02",
    title: "Estética corporal",
    short: "Um momento seu, com calma, para cuidar do corpo e sair renovada.",
    detail:
      "A estética corporal faz parte da experiência Beautique. Quais tratamentos estão disponíveis no momento e qual combina com você, a equipe confirma no atendimento.",
    points: ["Atendimento com agendamento", "Plano pensado para o seu objetivo", "Procedimentos e valores a confirmar"],
  },
  {
    id: "salao",
    number: "03",
    title: "Salão de beleza",
    short: "Cabelo e beleza no mesmo endereço, para você sair pronta de um lugar só.",
    detail:
      "Além da estética, a Beautique é salão de beleza. Serviços de salão, horários e valores são confirmados com a equipe pelo WhatsApp ou pelo Instagram.",
    points: ["Cabelo e beleza no mesmo espaço", "Agendamento pelo WhatsApp", "Serviços e valores a confirmar"],
  },
];

export const BRIDE_STEPS = [
  {
    title: "Conversa e reserva da data",
    text: "Você chama no WhatsApp, conta a data e o que imagina para o seu dia. A equipe confirma disponibilidade e monta a proposta com você.",
  },
  {
    title: "Um espaço só para você",
    text: "Dia da Noiva & Spa no endereço da Beautique, na R. Érico Pimentel Dias, 187, 1º andar, em Itapeva.",
  },
  {
    title: "Beleza sem correria",
    text: "Estética, salão e spa no mesmo lugar, para você se preparar com calma e aproveitar o momento.",
  },
];
