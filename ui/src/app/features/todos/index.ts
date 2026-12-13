import { Component, inject, signal } from '@angular/core';

import { Todo } from './Todo';
import { TodoList } from './todolist';
import { NewTodo } from './newtodo';
import { TodoService } from './service';
@Component({
  selector: 'todo-app',
  template:`
    <h1>Todo App</h1>
    <todo-new />
    <hr />
    <todo-list [todos]="todos()" />
    <button (click)="loadTodos()">get all</button>
  `,
  imports: [TodoList, NewTodo],
})
export class TodoApp {
  todo_service = inject(TodoService);
  todos = this.todo_service.todos;

  loadTodos() {
    this.todo_service.loadTodos();
  }
}
