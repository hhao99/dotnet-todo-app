import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Todo } from './Todo';
import { TodoList } from './todolist';
import { NewTodo } from './new';
import { TodoService } from './store';
import { EditTodo } from './edit';
import { TodoItem } from './item'
@Component({
  selector: 'todo-app',
  templateUrl: './index.html',
  imports: [TodoList, NewTodo, RouterLink, RouterOutlet],
})
class TodoApp {
  readonly store = inject(TodoService);
}

export { TodoApp, TodoList, TodoItem, NewTodo, EditTodo};