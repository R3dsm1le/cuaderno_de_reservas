import { Injectable } from '@angular/core';
import { signal } from '@angular/core';

export interface ToastMessage {
  id: number;
  message: string;
  type: 'error' | 'success';
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly messages = signal<ToastMessage[]>([]);
  private nextId = 0;

  readonly toasts = this.messages.asReadonly();

  showError(message: string): void {
    this.add(message, 'error');
  }

  showSuccess(message: string): void {
    this.add(message, 'success');
  }

  remove(id: number): void {
    this.messages.update((list) => list.filter((t) => t.id !== id));
  }

  private add(message: string, type: 'error' | 'success'): void {
    const id = this.nextId++;
    this.messages.update((list) => [...list, { id, message, type }]);
  }
}
