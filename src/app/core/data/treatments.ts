import { WhatsappMessageKey } from './site-content';

/**
 * Áreas e tratamentos. Somente tratamentos CONFIRMADOS aparecem na tela.
 * Textos informativos, nomes genéricos (nunca marcas), sem promessa de resultado.
 * TODO: revisão da Drª. em todos os textos deste arquivo.
 */

export interface Treatment {
  readonly id: string;
  readonly name: string;
  /** Texto curto informativo. TODO: revisão da Drª. */
  readonly summary: string;
  /** true = confirmado pela Drª. e exibido no site. */
  readonly confirmed: boolean;
}

export interface Area {
  readonly id: 'facial' | 'corporal' | 'capilar';
  readonly index: string;
  readonly name: string;
  /** Linha de apoio em itálico (texto grande). */
  readonly tagline: string;
  /** Descrição geral informativa. TODO: revisão da Drª. */
  readonly description: string;
  readonly message: Exclude<WhatsappMessageKey, 'location'>;
  readonly treatments: readonly Treatment[];
  /** Nome do arquivo em public/img (sem largura/extensão) ou '' se ainda não houver foto. */
  readonly image: string;
  readonly imageAlt: string;
}

const CONSULT_NOTE = 'A indicação é definida na consulta.';

export const AREAS: readonly Area[] = [
  {
    id: 'facial',
    index: '01',
    name: 'Facial',
    tagline: 'a pele do rosto, com cuidado e naturalidade',
    // TODO: revisão da Drª.
    description: `Cuidados para a saúde e a qualidade da pele do rosto, sempre respeitando os traços de cada pessoa. ${CONSULT_NOTE}`,
    message: 'facial',
    treatments: [
      {
        id: 'preenchimento-labial',
        name: 'Preenchimento labial',
        // TODO: revisão da Drª.
        summary:
          'Uso de ácido hialurônico para tratar contorno, hidratação e volume dos lábios, com planejamento individual e foco em um resultado harmônico.',
        confirmed: true,
      },
      {
        id: 'bioestimulador-facial',
        name: 'Bioestimulador de colágeno',
        // TODO: revisão da Drª.
        summary:
          'Substâncias que estimulam a produção natural de colágeno pelo organismo, contribuindo para a firmeza e a qualidade da pele ao longo do tempo.',
        confirmed: true,
      },
      // TODO: confirmar com a Drª. outros procedimentos faciais (ocultos até lá).
    ],
    image: 'dra-rosto',
    imageAlt: 'Rosto da Drª. Letícia Marques, com pele luminosa e expressão serena',
  },
  {
    id: 'corporal',
    index: '02',
    name: 'Corporal',
    tagline: 'saúde e qualidade da pele do corpo',
    // TODO: revisão da Drª.
    description: `Avaliação e cuidados voltados à qualidade da pele do corpo, com um plano pensado para a sua rotina e as suas necessidades. ${CONSULT_NOTE}`,
    message: 'body',
    treatments: [
      // TODO: confirmar com a Drª. quais procedimentos corporais ela realiza
      // (ex.: bioestimulador corporal, flacidez, estrias). Ocultos até a confirmação.
      { id: 'bioestimulador-corporal', name: 'Bioestimulador de colágeno corporal', summary: '', confirmed: false },
    ],
    image: '', // TODO: foto da área corporal (ver docs/curadoria-imagens.md)
    imageAlt: '',
  },
  {
    id: 'capilar',
    index: '03',
    name: 'Capilar',
    tagline: 'cuidado com o couro cabeludo e os fios',
    // TODO: revisão da Drª.
    description: `Avaliação do couro cabeludo e dos fios para entender as causas de cada queixa e orientar o cuidado adequado. ${CONSULT_NOTE}`,
    message: 'hair',
    treatments: [
      {
        id: 'tratamentos-capilares',
        name: 'Tratamentos capilares',
        // TODO: revisão da Drª.
        summary:
          'Investigação da queda e de alterações do couro cabeludo, com abordagem individual que pode envolver orientações, terapias em consultório e acompanhamento.',
        confirmed: true,
      },
      // TODO: confirmar subitens (avaliação da queda, terapias capilares etc.).
    ],
    image: '', // TODO: foto da área capilar (ver docs/curadoria-imagens.md)
    imageAlt: '',
  },
];

export function confirmedTreatments(area: Area): Treatment[] {
  return area.treatments.filter((t) => t.confirmed);
}

/** Tratamentos confirmados (para o schema.org MedicalProcedure). */
export const CONFIRMED_TREATMENTS = AREAS.flatMap((a) => confirmedTreatments(a));

export const CONSULTATION_NOTE = CONSULT_NOTE;
