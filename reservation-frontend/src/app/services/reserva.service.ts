import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import type { Reserva, CrearReservaDto } from '../models/reserva.model';

@Injectable({
  providedIn: 'root',
})
export class ReservaService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/reservas`;

  obtenerTodas(): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(this.baseUrl);
  }

  crear(reserva: CrearReservaDto): Observable<Reserva> {
    return this.http.post<Reserva>(this.baseUrl, reserva);
  }

  cancelar(id: string | number): Observable<Reserva> {
    return this.http.delete<Reserva>(`${this.baseUrl}/${id}`, {});
  }
}
