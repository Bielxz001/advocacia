//  WhatsApp
export const WHATSAPP_NUMBER = "5511999999999";
export const WHATSAPP_MSG = encodeURIComponent(
  "Olá, Dra. Ana! Gostaria de agendar uma consulta.",
);
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;

//  Imagens
export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1604904612715-47bf9d9bc670?w=1600&h=960&fit=crop&auto=format&q=80";
export const ATTORNEY_IMAGE =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0-dVbmo84OTDUXS366APAm579uEWg_MTVAs7nyyvLwA&s=10";

//  Áreas de atuação
export const areas = [
  {
    title: "Direito de Família",
    desc: "Divórcio, guarda de filhos, pensão alimentícia, inventário e partilha de bens — com sensibilidade e firmeza.",
  },
  {
    title: "Direito Trabalhista",
    desc: "Defesa de direitos do trabalhador: rescisão indevida, horas extras, assédio moral e reconhecimento de vínculo.",
  },
  {
    title: "Direito Civil",
    desc: "Contratos, responsabilidade civil, indenizações e proteção patrimonial com estratégia e precisão técnica.",
  },
  {
    title: "Direito Previdenciário",
    desc: "Aposentadoria, benefícios por incapacidade, revisão de benefícios e planejamento previdenciário.",
  },
];

//  Diferenciais
export const diferenciais = [
  {
    title: "Atendimento Humanizado",
    desc: "Cada caso é único. Ouvimos com atenção, explicamos com clareza e agimos com dedicação total ao seu problema.",
  },
  {
    title: "Experiência Comprovada",
    desc: "Mais de uma década de atuação com histórico sólido em tribunais de São Paulo e resultado consistente.",
  },
  {
    title: "Sigilo Garantido",
    desc: "Absoluta confidencialidade em todos os atendimentos. Suas informações estão seguras — é ética profissional.",
  },
];

//  Stats
export const stats = [
  { value: "12+", label: "Anos de experiência" },
  { value: "500+", label: "Casos encerrados" },
  { value: "98%", label: "Clientes satisfeitos" },
];

//  Depoimentos
export const depoimentos = [
  {
    name: "Carla Mendonça",
    role: "Processo de divórcio",
    text: "A Dra. Ana foi essencial no processo mais difícil da minha vida. Sua competência e sensibilidade me deram segurança em cada etapa.",
  },
  {
    name: "Fernanda Ribeiro",
    role: "Direito Trabalhista",
    text: "Fui demitida de forma irregular após 8 anos de empresa. Com o trabalho da Dra. Ana, recebi tudo que era de direito mais indenização.",
  },
  {
    name: "Marcos Teixeira",
    role: "Aposentadoria por invalidez",
    text: "Batalha de 2 anos com o INSS resolvida em menos de 4 meses. Profissionalismo exemplar, comunicação clara e resultado concreto.",
  },
];

//  Conquistas
export const conquistas = [
  "Graduada com louvor pela USP — Faculdade de Direito do Largo de São Francisco",
  "Especialização em Direito de Família pela PUC-SP",
  "Membro da Comissão de Direito de Família — OAB/SP",
  "Professora convidada de pós-graduação em Direito Civil",
  "Mais de 500 casos encerrados com êxito em 12 anos de atuação",
];
