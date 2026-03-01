/**
 * Servicios disponibles para reserva en el sistema.
 */
export const SERVICIOS_RESERVA = [
  { id: 'corte-pelo', label: 'Corte de pelo' },
  { id: 'manicura', label: 'Manicura' },
  { id: 'pedicura', label: 'Pedicura' },
  { id: 'masaje', label: 'Masaje' },
  { id: 'tratamiento-facial', label: 'Tratamiento facial' },
  { id: 'coloracion', label: 'Coloración' },
  { id: 'peinado', label: 'Peinado' },
  { id: 'barba', label: 'Arreglo de barba' },
] as const;

export type IdServicio = (typeof SERVICIOS_RESERVA)[number]['id'];
