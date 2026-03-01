export interface Reserva {
  /** Backend returns Long (number); accept both for compatibility */
  id: string | number;
  clientName: string;
  date: string;
  time: string;
  status: 'ACTIVE' | 'CANCELLED';
  service: string;
}

export interface CrearReservaDto {
  clientName: string;
  date: string;
  time: string;
  service: string;
}
