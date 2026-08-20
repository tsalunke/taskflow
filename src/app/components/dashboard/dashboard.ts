import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SAMPLE_TASKS } from '../../models/task';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  tasks = signal(SAMPLE_TASKS);
  completedCount = computed(() => this.tasks().filter((t) => t.completed).length);
}
