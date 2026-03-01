import {
  ChangeDetectionStrategy,
  Component,
  inject,
} from '@angular/core';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="fixed bottom-4 right-4 z-50 flex w-full max-w-md flex-col gap-2"
      aria-label="Notificaciones"
    >
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          role="alert"
          [attr.aria-live]="toast.type === 'error' ? 'assertive' : 'polite'"
          class="toast-hand flex items-start gap-3 px-4 py-3"
          [class.toast-hand--error]="toast.type === 'error'"
          [class.toast-hand--success]="toast.type !== 'error'"
        >
          <span class="min-w-0 flex-1">{{ toast.message }}</span>
          <button
            type="button"
            (click)="toastService.remove(toast.id)"
            class="shrink-0 rounded-full border border-slate-800 px-2 py-1 text-xs leading-none hover:bg-slate-800 hover:text-white transition-colors"
            [attr.aria-label]="'Cerrar notificación'"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastComponent {
  protected readonly toastService = inject(ToastService);
}
