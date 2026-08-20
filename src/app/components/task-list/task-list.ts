import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task';
import { PriorityLabelPipe } from '../../pipes/priority-label.pipe';

@Component({
  selector: 'app-task-list',
  imports: [TitleCasePipe, DatePipe, RouterLink, PriorityLabelPipe],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
  private taskService = inject(TaskService);
  tasks = signal<Task[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  completedCount = computed(() => this.tasks().filter((t) => t.completed).length);

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.loading.set(true);
    this.error.set(null);
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load tasks.');
        this.loading.set(false);
      },
    });
  }

  toggleCompletion(task: Task) {
    this.tasks.update((list) =>
      list.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t)),
    );
  }
}
