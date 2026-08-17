export type PurposeCategory = {
  id: string;
  title: string;
  items: { id: string; emoji: string; label: string }[];
};

export const PURPOSE_CATEGORIES: PurposeCategory[] = [
  {
    id: 'daily',
    title: 'Uso diário nacional',
    items: [
      { id: 'transfers', emoji: '💵', label: 'Transferências' },
      { id: 'schedules', emoji: '📝', label: 'Agendamentos' },
      { id: 'business', emoji: '💼', label: 'Contas Business' },
      { id: 'joint', emoji: '👫', label: 'Conta conjunta' },
      { id: 'metal', emoji: '💳', label: 'Cartão Metal' },
      { id: 'planning', emoji: '📝', label: 'Planejamento financeiro' },
      { id: 'openbanking', emoji: '📊', label: 'Open Banking' },
      { id: 'promos', emoji: '🎁', label: 'Promoções' },
      { id: 'kids', emoji: '🎒', label: 'Contas Kids & Teens' },
    ],
  },
  {
    id: 'global',
    title: 'Uso global internacional',
    items: [
      { id: 'intl-transfers', emoji: '🌎', label: 'Transferências internacionais' },
      { id: 'fx', emoji: '💱', label: 'Câmbio' },
      { id: 'intl-spend', emoji: '🛍️', label: 'Gastos internacionais' },
      { id: 'lounge', emoji: '✈️', label: 'Salas VIP' },
      { id: 'stays', emoji: '🏨', label: 'Reservas de estadias' },
    ],
  },
  {
    id: 'invest',
    title: 'Contas remuneradas, crédito e investimentos',
    items: [
      { id: 'yield', emoji: '💰', label: 'Contas remuneradas' },
      { id: 'stocks', emoji: '📈', label: 'Ações' },
      { id: 'crypto', emoji: '🔒', label: 'Cripto' },
      { id: 'metals', emoji: '🥈', label: 'Investimentos em ouro e prata' },
    ],
  },
  {
    id: 'shopping',
    title: 'Compras seguras',
    items: [
      { id: 'virtual-card', emoji: '🛡️', label: 'Cartão virtual' },
      { id: 'disposable', emoji: '🔁', label: 'Cartão descartável' },
    ],
  },
];
