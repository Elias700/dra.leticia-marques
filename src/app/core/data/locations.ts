/**
 * Locais de atendimento (dados reais). Endereços idênticos aos do schema.org (SEO local).
 * Campos vazios ficam ocultos na tela.
 */
export interface Location {
  readonly id: 'fatima' | 'aldeota' | 'dionisio-torres';
  readonly clinic: string;
  readonly street: string;
  readonly district: string;
  readonly city: string;
  readonly state: string;
  /** CEP. TODO: informar. */
  readonly zip: string;
  /** WhatsApp da clínica, se diferente do principal (só dígitos com DDI). TODO. */
  readonly whatsapp: string;
  /** Dias e horários de atendimento da Drª. nesta clínica. TODO. Vazio = "Horários em breve". */
  readonly hours: string;
}

export const LOCATIONS: readonly Location[] = [
  {
    id: 'fatima',
    clinic: 'Marv Clinic',
    street: 'Rua Martinho Rodrigues, 129',
    district: 'Fátima',
    city: 'Fortaleza',
    state: 'CE',
    zip: '' /* TODO */,
    whatsapp: '' /* TODO, se for diferente */,
    hours: '' /* TODO */,
  },
  {
    id: 'aldeota',
    clinic: 'Clínica Posturale',
    street: 'Avenida Santos Dumont, 3131 — Torre Del Paseo, 11º andar, sala 1121',
    district: 'Aldeota',
    city: 'Fortaleza',
    state: 'CE',
    zip: '' /* TODO */,
    whatsapp: '' /* TODO, se for diferente */,
    hours: '' /* TODO */,
  },
  {
    id: 'dionisio-torres',
    clinic: 'Via Clinic',
    street: 'Rua Visconde de Mauá, 2600',
    district: 'Dionísio Torres',
    city: 'Fortaleza',
    state: 'CE',
    zip: '' /* TODO */,
    whatsapp: '' /* TODO, se for diferente */,
    hours: '' /* TODO */,
  },
];

/** Endereço em uma linha (para mapas e "Como chegar"). */
export function fullAddress(loc: Location): string {
  return [`${loc.street}`, loc.district, `${loc.city} - ${loc.state}`, loc.zip].filter(Boolean).join(', ');
}

/** Query de busca para os mapas: inclui o nome da clínica para precisão. */
export function mapsQuery(loc: Location): string {
  return `${loc.clinic}, ${fullAddress(loc)}`;
}
