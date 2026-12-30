import { Component, inject } from '@angular/core';
// materials
import { MatCardModule } from '@angular/material/card';

import { Todo } from './Todo';
import { TodoService } from './store';
import { TodoItem } from './item';
@Component({
  selector: 'todo-list',
  template: `
    @if(store.todos.hasValue()) {
    <div>
      @for (todo of store.todos.value(); track todo.id) {
        <todo-item  [todo]="todo" />
      }
    </div>
    }
    @else if(store.isLoading()) {
      <div>Loading...</div>
    }
    @if(store.error()) {
      <div>Error: @store.error</div>
    }
  `,
  imports: [TodoItem],
})
export class TodoList {
  store = inject(TodoService);
}
