import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="text-center py-5">
      <div style="font-size:6rem;opacity:.15" class="mb-3">??</div>
      <h1 class="display-1 fw-bold" style="color:#6366f1">404</h1>
      <p class="fs-5 text-muted">Página no encontrada</p>
      <a routerLink="/dashboard" class="btn btn-primary mt-3">
        <i class="bi bi-house me-2"></i>Volver al Dashboard
      </a>
    </div>
  `
})
export class NotFound {}
