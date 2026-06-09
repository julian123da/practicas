import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../core/services/task';
import { StatCard } from '../../shared/components/stat-card/stat-card';
import { TaskCard } from '../../shared/components/task-card/task-card';
import { TaskStatus } from '../../core/models/task.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [StatCard, TaskCard, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  svc = inject(TaskService);
  get recent() { return this.svc.tasks().slice(0, 4); }
  onDelete(id: string) { this.svc.delete(id); }
  onStatus(e: { id: string; status: TaskStatus }) { this.svc.updateStatus(e.id, e.status); }
}
