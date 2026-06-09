import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './core/layout/navbar/navbar';
import { Sidebar } from './core/layout/sidebar/sidebar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Sidebar],
  template: `
    <div class="d-flex" style="min-height:100vh">
      <app-sidebar />
      <div class="flex-grow-1 d-flex flex-column">
        <app-navbar />
        <main class="p-4 flex-grow-1" style="background:#f1f5f9">
          <router-outlet />
        </main>
      </div>
    </div>
  `
})
export class App {}