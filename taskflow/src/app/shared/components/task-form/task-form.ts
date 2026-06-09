import { Component, output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../../core/services/task';
import { TaskPriority } from '../../../core/models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html'
})
export class TaskForm {
  submitted = output<void>();
  private svc = inject(TaskService);

  form = { title: '', description: '', priority: 'Media' as TaskPriority };
  priorities: TaskPriority[] = ['Baja', 'Media', 'Alta'];

  submit(): void {
    if (!this.form.title.trim()) return;
    this.svc.add({ title: this.form.title, description: this.form.description, priority: this.form.priority, status: 'Pendiente' });
    this.form = { title: '', description: '', priority: 'Media' };
    this.submitted.emit();
  }
}
