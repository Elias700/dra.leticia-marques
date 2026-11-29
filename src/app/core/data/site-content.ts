/**
 * Conteúdo central do site. Dados reais apenas — nunca invente (AGENTS.md §6).
 * Campos vazios ('') ficam OCULTOS na tela (nenhum "TODO" chega ao visitante).
 */

export const SITE = {
  /** false = noindex,nofollow em todas as páginas. Mude para true SOMENTE no lançamento. */
  launched: false,
  /** Domínio final, sem barra no fim. Ex.: 'https://www.draleticiamarques.com.br'. TODO: definir domínio. */
  url: '',
  name: 'Drª. Letícia Marques — Saúde da Pele e Estética Médica',
  shortName: 'Drª. Letícia Marques',
  locale: 'pt_BR',
  themeColor: '#494831',
  ogImage: '/og-image.jpg',
  title: 'Drª. Letícia Marques | Saúde da Pele em Fortaleza',
  description:
    'Saúde da pele e estética médica em Fortaleza com a Drª. Letícia Marques (CRM-CE 26541). Facial, corporal e capilar, em Fátima, Aldeota e Dionísio Torres.',
} as const;

export const DOCTOR = {
  name: 'Drª. Letícia Marques',
  /** Nome sem abreviação, para o schema.org. */
  fullName: 'Letícia Marques',
  role: 'Médica',
  crm: 'CRM-CE 26541',
  /**
   * RQE: TODO — confirmar com a Drª. se possui RQE, em qual especialidade e o número.
   * Enquanto vazio: NÃO usar "dermatologista" nem "especialista em ..." (Resolução CFM 2.336/2023).
   */
  rqe: '',
  /** Especialidade com RQE (ex.: 'Dermatologia'). Só preencher junto com o RQE. */
  specialty: '',
  /** Área de atuação (não é especialidade). */
  practiceArea: 'saúde da pele e estética médica',
  signature: 'Saúde da pele, beleza e naturalidade.',
  intro: 'Vem conhecer quem vai cuidar da sua pele e da sua autoestima.',
  city: 'Fortaleza – CE',
  /**
   * Formação e pós-graduações. TODO: preencher com dados confirmados pela Drª.
   * Pós-graduação deve ser apresentada como pós-graduação, nunca como especialidade.
   * Lista vazia = bloco oculto.
   */
  education: [] as readonly string[],
} as const;

/** Linha de identificação obrigatória (rodapé, Sobre, contato e cada local). */
export const DOCTOR_ID_LINE = [DOCTOR.name, DOCTOR.role, DOCTOR.crm, DOCTOR.rqe ? `RQE ${DOCTOR.rqe}` : '']
  .filter(Boolean)
  .join(' — ');

export const SOCIAL = {
  /** URL completa do Instagram. TODO: informar. Vazio = links ocultos. */
  instagram: '',
  /** Exibição do @ (ex.: '@draleticiamarques'). TODO. */
  instagramHandle: '',
} as const;

export const WHATSAPP = {
  /** TODO: DDI + DDD + número, só dígitos. Ex.: '5585999999999'. Vazio = abre o WhatsApp para a pessoa escolher o contato. */
  defaultNumber: '',
  messages: {
    default: 'Olá, Drª. Letícia! Vim pelo site e gostaria de agendar uma consulta.',
    facial: 'Olá, Drª. Letícia! Tenho interesse em tratamentos faciais e gostaria de agendar uma consulta.',
    body: 'Olá, Drª. Letícia! Tenho interesse em tratamentos corporais e gostaria de agendar uma consulta.',
    hair: 'Olá, Drª. Letícia! Tenho interesse em tratamento capilar e gostaria de agendar uma consulta.',
    location: 'Olá, Drª. Letícia! Gostaria de agendar uma consulta na {clinica} ({bairro}).',
  },
} as const;

export type WhatsappMessageKey = keyof typeof WHATSAPP.messages;

/** Âncoras do menu. */
export const NAV_LINKS = [
  { id: 'facial', label: 'Facial' },
  { id: 'corporal', label: 'Corporal' },
  { id: 'capilar', label: 'Capilar' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'onde-atendo', label: 'Onde atendo' },
  { id: 'duvidas', label: 'Dúvidas' },
] as const;

export const MARQUEE_WORDS = ['Facial', 'Corporal', 'Capilar', 'Saúde da pele', 'Naturalidade'] as const;

/**
 * Formulário de contato (opcional, além do WhatsApp).
 * TODO: definir o endpoint (ex.: Formspree, função serverless, CRM). Vazio = o formulário
 * monta uma mensagem e abre o WhatsApp com os dados que a pessoa digitou.
 */
export const CONTACT_FORM = {
  endpoint: '',
} as const;
