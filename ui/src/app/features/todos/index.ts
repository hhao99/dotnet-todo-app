import { Component, inject, signal } from '@angular/core';

import { Todo } from './Todo';
import { TodoList } from './todolist';
import { NewTodo } from './newtodo';
import { TodoService } from './store';
import { EditTodo } from './edittodo';
@Component({
  selector: 'todo-app',
  templateUrl: './index.html',
  imports: [TodoList, NewTodo, EditTodo],
})
export class TodoApp {
  readonly store = inject(TodoService);
}
