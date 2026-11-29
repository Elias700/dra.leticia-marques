/**
 * Dúvidas frequentes. Respostas prudentes e informativas, sem promessas.
 * TODO: revisão da Drª. em todas as respostas.
 */
export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const CLOSING = 'Cada caso é avaliado individualmente na consulta.';

export const FAQ: readonly FaqItem[] = [
  {
    id: 'bioestimulador',
    question: 'O que é bioestimulador de colágeno?',
    // TODO: revisão da Drª.
    answer: `É um tratamento injetável com substâncias que estimulam o próprio organismo a produzir colágeno. A resposta acontece de forma gradual e varia de pessoa para pessoa, de acordo com a idade, a qualidade da pele e os hábitos de vida. ${CLOSING}`,
  },
  {
    id: 'preenchimento-natural',
    question: 'O preenchimento labial fica natural?',
    // TODO: revisão da Drª.
    answer: `O objetivo do planejamento é respeitar as proporções do rosto e os traços de cada pessoa. A quantidade de produto, a técnica e o momento certo são definidos de forma individual, e possíveis efeitos e cuidados são explicados antes do procedimento. ${CLOSING}`,
  },
  {
    id: 'queda-cabelo',
    question: 'Quando procurar tratamento para queda de cabelo?',
    // TODO: revisão da Drª.
    answer: `Vale buscar avaliação médica quando a queda parece maior que o habitual, dura algumas semanas, vem acompanhada de falhas, afinamento dos fios ou alterações no couro cabeludo. A queda pode ter causas diferentes, por isso a investigação vem antes de qualquer tratamento. ${CLOSING}`,
  },
  {
    id: 'dor',
    question: 'Os tratamentos doem?',
    // TODO: revisão da Drª.
    answer: `A sensibilidade varia conforme o procedimento e a pessoa. Quando indicado, são usados recursos para aumentar o conforto, como anestésico tópico. Tudo é conversado antes, para que você saiba o que esperar. ${CLOSING}`,
  },
  {
    id: 'primeira-consulta',
    question: 'Como é a primeira consulta?',
    // TODO: revisão da Drª.
    answer: `É um momento de escuta: conversamos sobre suas queixas, seu histórico de saúde e seus objetivos, e a pele é avaliada com atenção. A partir disso, é proposto um plano individual, com explicação das opções, dos cuidados e dos possíveis riscos. ${CLOSING}`,
  },
  {
    id: 'clinicas',
    question: 'Em quais clínicas a Drª. atende?',
    answer:
      'A Drª. Letícia atende em três locais em Fortaleza: Marv Clinic (Rua Martinho Rodrigues, 129, Fátima), Clínica Posturale (Avenida Santos Dumont, 3131, Torre Del Paseo, 11º andar, sala 1121, Aldeota) e Via Clinic (Rua Visconde de Mauá, 2600, Dionísio Torres). Ao agendar pelo WhatsApp, você escolhe o local mais conveniente.',
  },
  {
    id: 'resultados',
    question: 'Os resultados são iguais para todas as pessoas?',
    // TODO: revisão da Drª.
    answer: `Não. Cada organismo responde de um jeito, e fatores como idade, genética, saúde geral e rotina de cuidados influenciam a evolução. Por isso o acompanhamento faz parte do tratamento. ${CLOSING}`,
  },
];
