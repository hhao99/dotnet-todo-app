import { inject, Service, computed, signal, linkedSignal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import type { Todo } from './Todo';

@Service()
export class TodoService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5200/api/v1/todos';

  // todosResource is a reactive resource that fetches the list of todos from the API.
  private todosResource = httpResource<Todo[]>(()=> this.apiUrl, {
    defaultValue: [],
  });

  readonly todos = this.todosResource.value.asReadonly();
  isLoading = this.todosResource.isLoading;
  error = this.todosResource.error;


  // reloadTodos() is a method that reloads the todos from the API.
  reloadTodos() {
    this.todosResource.reload();
  }

  // add todo
  addTodoLoading = signal<boolean>(false);
  addTodoError = signal<string | null>(null);

  async addTodo(task: string): Promise<void> {
    this.addTodoLoading.set(true);
    this.http.post<Todo>(this.apiUrl, {task, completed: false}).subscribe({
      next: (data)=> {
        const createdTodo = data as Todo;
        if(createdTodo) {
          this.todosResource.update( (list)=> [...list, createdTodo]);
        }
        this.addTodoLoading.set(false);
      },
      error: (err) => {
        this.addTodoError.set(err);
        console.log("Create todo failed: ", err);
      }
    });
  }

  async deleteTodo(id:number|null) {
    const url = `${this.apiUrl}/${id}`;
    this.http.delete<void>(url).subscribe({
      next: ()=> {
        console.log("delete successfully");
        this.todosResource.update( (list) => list.filter( todo => todo.id !== id));
      },
      error: (err) => {
        console.log("Failed to delete: ",err);
      }
    });

  }
  async updateTodo(id:number, todo: Todo) {
    const url = `${this.apiUrl}/id`;
    this.http.put(url, todo).subscribe({
      next: (data)=> {
        console.log("update successfully");
        this.todosResource.reload();
      },
      error: (err) => {
        console.log("update error: ", err);
      }
    })

  }

  async getTodoById(id:number) {
    const url = `${this.apiUrl}/{id}`;
    let todo: Todo;
    this.http.get(url).subscribe( (data)=> {
      const todo = data as Todo;
      return todo;
    })
  }

 }

