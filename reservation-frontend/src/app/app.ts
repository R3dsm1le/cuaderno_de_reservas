import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CrearReservaFormComponent } from './components/crear-reserva-form/crear-reserva-form.component';
import { TablaReservasComponent } from './components/tabla-reservas/tabla-reservas.component';
import { ToastComponent } from './components/toast/toast.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    CrearReservaFormComponent,
    TablaReservasComponent,
    ToastComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
