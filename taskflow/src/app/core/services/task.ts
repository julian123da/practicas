import { Injectable, signal, computed } from '@angular/core';
import { Task, TaskStatus } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly KEY = 'taskflow_tasks';
  private _tasks = signal<Task[]>(this.load());

  readonly tasks      = this._tasks.asReadonly();
  readonly total      = computed(() => this._tasks().length);
  readonly pending    = computed(() => this._tasks().filter(t => t.status === 'Pendiente').length);
  readonly inProgress = computed(() => this._tasks().filter(t => t.status === 'En Progreso').length);
  readonly completed  = computed(() => this._tasks().filter(t => t.status === 'Completada').length);

  add(data: Omit<Task,'id'|'createdAt'>): void {
    const t: Task = { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    this.save([t, ...this._tasks()]);
  }

  updateStatus(id: string, status: TaskStatus): void {
    this.save(this._tasks().map(t => t.id === id ? { ...t, status } : t));
  }

  delete(id: string): void {
    this.save(this._tasks().filter(t => t.id !== id));
  }

  private save(tasks: Task[]): void {
    this._tasks.set(tasks);
    localStorage.setItem(this.KEY, JSON.stringify(tasks));
  }

  private load(): Task[] {
    try {
      const d = localStorage.getItem(this.KEY);
      return d ? JSON.parse(d) : this.seed();
    } catch { return this.seed(); }
  }

  private seed(): Task[] {
    return [
      { id: '1', title: 'Diseñar wireframes', description: 'Crear mockups de las pantallas principales', status: 'Completada', priority: 'Alta', createdAt: '2025-06-01T10:00:00Z' },
      { id: '2', title: 'Configurar Angular', description: 'Setup inicial del proyecto con Bootstrap', status: 'En Progreso', priority: 'Alta', createdAt: '2025-06-02T09:00:00Z' },
      { id: '3', title: 'Crear componentes', description: 'Navbar, sidebar y tarjetas reutilizables', status: 'En Progreso', priority: 'Media', createdAt: '2025-06-03T11:00:00Z' },
      { id: '4', title: 'Integrar LocalStorage', description: 'Persistencia de datos en el navegador', status: 'Pendiente', priority: 'Media', createdAt: '2025-06-04T08:00:00Z' },
      { id: '5', title: 'Testing final', description: 'Pruebas de integración y corrección de bugs', status: 'Pendiente', priority: 'Baja', createdAt: '2025-06-05T14:00:00Z' },
    ];
  }
}
