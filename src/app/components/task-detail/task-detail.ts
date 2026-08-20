import { Component, OnInit, inject, input, signal } from '@angular/core';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task';
import { PriorityLabelPipe } from '../../pipes/priority-label.pipe';

@Component({
  selector: 'app-task-detail',
  imports: [TitleCasePipe, DatePipe, PriorityLabelPipe],
  templateUrl: './task-detail.html',
})
export class TaskDetail implements OnInit {
  readonly id = input.required<string>();
  private taskService = inject(TaskService);
  task = signal<Task | undefined>(undefined);

  ngOnInit() {
    this.taskService.getTask(Number(this.id())).subscribe((t) => this.task.set(t));
  }
}
