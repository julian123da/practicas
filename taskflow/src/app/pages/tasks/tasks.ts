import { Component, inject, signal } from '@angular/core';
import { TaskService } from '../../core/services/task';
import { TaskCard } from '../../shared/components/task-card/task-card';
import { TaskForm } from '../../shared/components/task-form/task-form';
import { TaskStatus } from '../../core/models/task.model';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskCard, TaskForm],
  templateUrl: './tasks.html'
})
export class Tasks {
  svc = inject(TaskService);
  showForm = signal(false);
  onDelete(id: string) { this.svc.delete(id); }
  onStatus(e: { id: string; status: TaskStatus }) { this.svc.updateStatus(e.id, e.status); }
}
