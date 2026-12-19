import { Component, inject } from '@angular/core';
import { Todo } from './Todo';
import { TodoService } from './store';
import { TodoItem } from './todoitem';
@Component({
  selector: 'todo-list',
  template: `
    @if(store.todos()) {
    <div>
      @for (todo of store.todos(); track todo.id) {
        <todo-item  [todo]="todo" />
      }
    </div>
    }
    @else if(store.isLoading()) {
      <div>Loading...</div>
    }
    @if(store.error()) {
      <div>Error: @store.error()</div>
    }
  `,
  imports: [TodoItem],
})
export class TodoList {
  store = inject(TodoService);
}
