import { Component, input, inject} from '@angular/core';
import { TodoService } from './store';
import { Todo} from './Todo';
@Component({
  selector: 'todo-item',
  template: `
    <div>
      <input type='checkbox' [checked]='todo().completed' />
      <span>{{ todo().task }}</span>
      <button class='mx-2' (click)="onDelete()">X</button>
      <button (click)="onSelect()">S</button>
    </div>
  `
})
export class TodoItem {
  readonly store = inject(TodoService);
  todo = input.required<Todo>();
  onDelete() {
    this.store.deleteTodo(this.todo().id);
  }
  onSelect() {
  }
}
