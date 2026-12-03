export type GuestColor = {
  id: string;
  name: string;
  hex: string;
  description: string;
  /** Fundo da composição quando a cor está ativa e cor do texto sobre ele. */
  stage: string;
  ink: string;
  /** Cor sutil para detalhes (linhas, legenda). */
  muted: string;
};

// Códigos de referência do briefing. Ajuste aqui caso o moodboard original indique outro tom.
export const GUEST_COLORS: GuestColor[] = [
  { id: 'cacau', name: 'Marrom cacau', hex: '#714522', description: 'Terroso, elegante e acolhedor.', stage: '#eadbc6', ink: '#3a2412', muted: '#8a6a4d' },
  { id: 'terracota', name: 'Terracota', hex: '#AF5525', description: 'Quente, expressivo e autêntico.', stage: '#f0d8c4', ink: '#4a210d', muted: '#9a6446' },
  { id: 'vinho', name: 'Vinho', hex: '#7C202C', description: 'Marcante e sofisticado.', stage: '#eed6d2', ink: '#3d0f16', muted: '#8f5a5f' },
  { id: 'oliva', name: 'Oliva', hex: '#626035', description: 'Natural, urbano e discreto.', stage: '#e2dfc6', ink: '#2c2b15', muted: '#7a7752' },
  { id: 'bege', name: 'Bege', hex: '#DDB88C', description: 'Neutro, leve e versátil.', stage: '#6e5236', ink: '#fbf2e3', muted: '#d7bf9f' },
  { id: 'offwhite', name: 'Off-white', hex: '#F5EDD9', description: 'Minimalista, suave e atemporal.', stage: '#33702e', ink: '#f5edd9', muted: '#bcd3b6' },
];

export const byId = (id: string) => GUEST_COLORS.find((c) => c.id === id)!;

export type Look = {
  id: string;
  title: string;
  top: string;
  bottom: string;
  /** Tom personalizado para a peça de baixo (ex.: monocromático). */
  bottomHex?: string;
  note: string;
};

export const LOOKS: Look[] = [
  { id: 'cacau-off', title: 'Marrom cacau com off-white', top: 'cacau', bottom: 'offwhite', note: 'Camisa em cacau, calça ampla clara. Contraste suave e elegante.' },
  { id: 'oliva-bege', title: 'Oliva com bege', top: 'oliva', bottom: 'bege', note: 'Tons naturais e urbanos, com caimento confortável.' },
  { id: 'vinho-off', title: 'Vinho com off-white', top: 'vinho', bottom: 'offwhite', note: 'O vinho marca presença; o off-white equilibra.' },
  { id: 'terra-bege', title: 'Terracota com bege', top: 'terracota', bottom: 'bege', note: 'Calor e leveza, ideal para a luz do palco.' },
  { id: 'mono', title: 'Monocromático terroso', top: 'cacau', bottom: 'cacau', bottomHex: '#4f2f17', note: 'Uma só família de cor, em tons de cacau sobrepostos.' },
];
