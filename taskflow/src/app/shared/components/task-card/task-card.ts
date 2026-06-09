import { Component, input, output } from '@angular/core';
import { Task, TaskStatus } from '../../../core/models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss'
})
export class TaskCard {
  task          = input.required<Task>();
  deleted       = output<string>();
  statusChanged = output<{ id: string; status: TaskStatus }>();

  statuses: TaskStatus[] = ['Pendiente', 'En Progreso', 'Completada'];

  priorityClass(): string {
    return { Alta: 'danger', Media: 'warning', Baja: 'success' }[this.task().priority] ?? 'secondary';
  }
  statusClass(): string {
    return { 'Completada': 'success', 'En Progreso': 'primary', 'Pendiente': 'secondary' }[this.task().status] ?? 'secondary';
  }
}
