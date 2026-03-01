import {
  ChangeDetectionStrategy,
  Component,
  inject,
  output,
  signal,
} from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ReservaService } from '../../services/reserva.service';
import { ToastService } from '../../services/toast.service';
import { SERVICIOS_RESERVA } from '../../constants/servicios';

@Component({
  selector: 'app-crear-reserva-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    <form
      [formGroup]="form"
      (ngSubmit)="onSubmit()"
      class="flex max-w-xl flex-col gap-5"
    >
      <div class="flex flex-col gap-1">
        <label for="clientName" class="text-sm font-semibold text-slate-900">
          Nombre del cliente <span class="text-rose-500" aria-hidden="true">*</span>
        </label>
        <input
          id="clientName"
          type="text"
          formControlName="clientName"
          autocomplete="name"
          [attr.aria-required]="true"
          [attr.aria-invalid]="form.get('clientName')?.invalid && form.get('clientName')?.touched"
          class="input-hand"
        />
        @if (form.get('clientName')?.invalid && form.get('clientName')?.touched) {
          <span class="text-sm text-rose-600" role="alert">
            El nombre del cliente es obligatorio.
          </span>
        }
      </div>

      <div class="flex flex-col gap-1">
        <label for="date" class="text-sm font-semibold text-slate-900">
          Fecha <span class="text-rose-500" aria-hidden="true">*</span>
        </label>
        <input
          id="date"
          type="date"
          formControlName="date"
          [attr.aria-required]="true"
          [attr.aria-invalid]="form.get('date')?.invalid && form.get('date')?.touched"
          class="input-hand"
        />
        @if (form.get('date')?.invalid && form.get('date')?.touched) {
          <span class="text-sm text-rose-600" role="alert">
            La fecha es obligatoria.
          </span>
        }
      </div>

      <div class="flex flex-col gap-1">
        <label for="time" class="text-sm font-semibold text-slate-900">
          Hora <span class="text-rose-500" aria-hidden="true">*</span>
        </label>
        <input
          id="time"
          type="time"
          formControlName="time"
          [attr.aria-required]="true"
          [attr.aria-invalid]="form.get('time')?.invalid && form.get('time')?.touched"
          class="input-hand"
        />
        @if (form.get('time')?.invalid && form.get('time')?.touched) {
          <span class="text-sm text-rose-600" role="alert">
            La hora es obligatoria.
          </span>
        }
      </div>

      <div class="flex flex-col gap-1">
        <label for="service" class="text-sm font-semibold text-slate-900">
          Servicio <span class="text-rose-500" aria-hidden="true">*</span>
        </label>
        <select
          id="service"
          formControlName="service"
          [attr.aria-required]="true"
          [attr.aria-invalid]="form.get('service')?.invalid && form.get('service')?.touched"
          class="input-hand"
        >
          <option value="" disabled>Seleccione un servicio</option>
          @for (s of servicios; track s.id) {
            <option [value]="s.id">{{ s.label }}</option>
          }
        </select>
        @if (form.get('service')?.invalid && form.get('service')?.touched) {
          <span class="text-sm text-rose-600 dark:text-rose-400" role="alert">
            Debe seleccionar un servicio.
          </span>
        }
      </div>

      <button
        type="submit"
        [disabled]="form.invalid || submitting()"
        class="btn-hand mt-2 self-start"
      >
        @if (submitting()) {
          Guardando…
        } @else {
          Crear reserva
        }
      </button>
    </form>
  `,
})
export class CrearReservaFormComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly reservaService = inject(ReservaService);
  private readonly toastService = inject(ToastService);

  readonly reservaCreada = output<void>();

  protected readonly servicios = SERVICIOS_RESERVA;
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.group({
    clientName: ['', Validators.required],
    date: ['', Validators.required],
    time: ['', Validators.required],
    service: ['', Validators.required],
  });

  protected onSubmit(): void {
    if (this.form.invalid || this.submitting()) return;
    const value = this.form.getRawValue();
    this.submitting.set(true);
    this.reservaService.crear(value).subscribe({
      next: () => {
        this.submitting.set(false);
        this.form.reset();
        this.reservaCreada.emit();
      },
      error: (err) => {
        this.submitting.set(false);
        const message =
          err?.error?.message ??
          err?.message ??
          'Error al guardar la reserva. Inténtelo de nuevo.';
        this.toastService.showError(message);
      },
    });
  }
}
