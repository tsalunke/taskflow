import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Task } from '../models/task';

@Service()
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos';

  getTasks(): Observable<Task[]> {
    return this.http
      .get<any[]>(this.apiUrl, { params: { _limit: '15' } })
      .pipe(map((todos) => todos.map((t) => this.toTask(t))));
  }

  getTask(id: number): Observable<Task> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(map((t) => this.toTask(t)));
  }

  private toTask(todo: any): Task {
    const priorities: Task['priority'][] = ['low', 'medium', 'high'];
    return {
      id: todo.id,
      title: todo.title,
      description: `Task #${todo.id}, assigned to user ${todo.userId}.`,
      priority: priorities[todo.id % 3],
      completed: todo.completed,
      dueDate: new Date(Date.now() + (todo.id % 30) * 86400000).toISOString(),
    };
  }
}
