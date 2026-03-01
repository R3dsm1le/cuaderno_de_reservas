import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { ReservaService } from '../../services/reserva.service';
import { ToastService } from '../../services/toast.service';
import type { Reserva } from '../../models/reserva.model';

@Component({
  selector: 'app-tabla-reservas',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  template: `
    <section
      class="card-hand wobbly-md shadow-hand bg-white/95 px-4 py-4 md:px-6 md:py-6 rotate-1 overflow-hidden"
      aria-labelledby="tabla-reservas-heading"
    >
      <div
        class="mb-3 flex flex-col gap-1 border-b border-dashed border-slate-500 pb-3"
      >
        <h2
          id="tabla-reservas-heading"
          class="text-2xl leading-snug text-slate-900 flex items-center gap-2"
        >
          Reservas
          <span class="badge-hand badge-hand--muted text-[0.65rem] md:text-xs">
            Paso 2
          </span>
        </h2>
        <p class="mt-0.5 text-sm text-slate-700">
          Listado de todas las reservas. Puedes cancelar las activas.
        </p>
      </div>

      @if (loading()) {
        <div
          class="flex items-center justify-center gap-2 px-4 py-10 text-slate-700"
        >
          <svg
            class="h-5 w-5 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>Cargando reservas…</span>
        </div>
      } @else if (error()) {
        <div
          class="px-4 py-8 text-center text-sm text-rose-600"
          role="alert"
        >
          {{ error() }}
        </div>
      } @else if (reservas().length === 0) {
        <div
          class="px-4 py-10 text-center text-slate-700"
        >
          <p class="text-base font-semibold">No hay reservas</p>
          <p class="mt-1 text-sm">
            Crea una desde el formulario de arriba. Este espacio se llenará como una página más de tu cuaderno.
          </p>
        </div>
      } @else {
        <div class="overflow-x-auto">
          <table
            class="w-full min-w-[640px] text-left text-sm text-slate-800"
          >
            <thead>
              <tr
                class="border-b border-dashed border-slate-500 bg-[#fff9c4]/60"
              >
                <th
                  scope="col"
                  class="px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-800"
                >
                  Cliente
                </th>
                <th
                  scope="col"
                  class="px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-800"
                >
                  Fecha
                </th>
                <th
                  scope="col"
                  class="px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-800"
                >
                  Hora
                </th>
                <th
                  scope="col"
                  class="px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-800"
                >
                  Servicio
                </th>
                <th
                  scope="col"
                  class="px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-800"
                >
                  Estado
                </th>
                <th scope="col" class="px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-800">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              @for (r of reservas(); track r.id) {
                <tr
                  class="border-b border-dashed border-slate-300 transition-transform duration-100 hover:-rotate-1 hover:bg-[#fff9c4]/40"
                >
                  <td class="px-4 py-3 font-semibold text-slate-900">
                    {{ r.clientName }}
                  </td>
                  <td class="px-4 py-3">{{ formatDate(r.date) }}</td>
                  <td class="px-4 py-3">{{ formatTime(r.time) }}</td>
                  <td class="px-4 py-3">{{ r.service }}</td>
                  <td class="px-4 py-3">
                    <span
                      [class]="
                        'badge-hand ' +
                        (r.status === 'ACTIVE' ? 'badge-hand--active' : 'badge-hand--muted')
                      "
                    >
                      {{ r.status === 'ACTIVE' ? 'Activa' : 'Cancelada' }}
                    </span>
                  </td>
                  <td class="px-4 py-3">
                    @if (r.status === 'ACTIVE') {
                      <button
                        type="button"
                        (click)="cancelar(r.id)"
                        [disabled]="cancellingId() === r.id"
                        class="btn-hand btn-hand-secondary text-xs px-3 py-1.5 h-9"
                      >
                        @if (cancellingId() === r.id) {
                          Cancelando…
                        } @else {
                          Cancelar
                        }
                      </button>
                    } @else {
                      <span class="text-slate-400">—</span>
                    }
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </section>
  `,
})
export class TablaReservasComponent {
  private readonly reservaService = inject(ReservaService);
  private readonly toastService = inject(ToastService);

  protected readonly reservas = signal<Reserva[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly cancellingId = signal<string | number | null>(null);

  constructor() {
    this.loadReservas();
  }

  loadReservas(): void {
    this.loading.set(true);
    this.error.set(null);
    this.reservaService.obtenerTodas().subscribe({
      next: (list) => {
        this.reservas.set(list);
        this.loading.set(false);
      },
      error: (err) => {
        const msg =
          err?.error?.message ?? err?.message ?? 'Error al cargar las reservas.';
        this.error.set(msg);
        this.loading.set(false);
        this.toastService.showError(msg);
      },
    });
  }

  protected cancelar(id: string | number): void {
    this.cancellingId.set(id);
    this.reservaService.cancelar(id).subscribe({
      next: () => {
        this.cancellingId.set(null);
        this.loadReservas();
        this.toastService.showSuccess('Reserva cancelada.');
      },
      error: (err) => {
        this.cancellingId.set(null);
        const msg =
          err?.error?.message ?? err?.message ?? 'Error al cancelar.';
        this.toastService.showError(msg);
      },
    });
  }

  protected formatDate(value: string): string {
    if (!value) return '—';
    try {
      const d = new Date(value);
      return Number.isNaN(d.getTime())
        ? value
        : d.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          });
    } catch {
      return value;
    }
  }

  protected formatTime(value: string): string {
    if (!value) return '—';
    if (value.length <= 5) return value;
    return value.slice(0, 5);
  }
}
