import { inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { Todo } from './Todo';

@Service()
export class TodoService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5200/api/v1/todos';
  private todosSignal= signal<Todo[]>([]);
  private loadingSignal = signal<boolean>(false);

  readonly todos = this.todosSignal.asReadonly();
  readonly isLoading = this.loadingSignal.asReadonly();

 loadTodos() {
  this.http.get(this.apiUrl).subscribe((data)=>{
    this.todosSignal.set(data as Todo[]);
  })
 }
 addTodo(task: string) {
  const new_todo: Todo = { id: 0,  task, completed: false }
  this.http.post<Todo>(this.apiUrl, new_todo).subscribe((data)=>{
    const currentTodos = this.todosSignal();
    this.todosSignal.set([...currentTodos, data]);
  })
 }
}
