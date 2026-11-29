/**
 * Depoimentos. SOMENTE textos reais fornecidos pela Drª., publicados de forma fiel,
 * sem dados de saúde identificáveis. Nunca invente.
 * TODO: receber depoimentos reais e mudar `enabled` para true.
 */
export interface Testimonial {
  readonly text: string;
  /** Apenas iniciais ou primeiro nome, com autorização. */
  readonly author: string;
}

export const TESTIMONIALS = {
  enabled: false,
  items: [] as readonly Testimonial[],
} as const;
