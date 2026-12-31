import { Component, inject } from '@angular/core';
// materials
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';

import { Todo } from './Todo';
import { TodoService } from './store';
import { TodoItem } from './item';
@Component({
  selector: 'todo-list',
  templateUrl: './list.html',
  imports: [TodoItem, MatCardModule, MatListModule],
})
export class TodoList {
  store = inject(TodoService);
}
