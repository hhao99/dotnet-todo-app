import { Component, input, inject} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TodoService } from './store';
import { Todo} from './Todo';
@Component({
  selector: 'todo-item',
  imports: [ RouterLink],
  template: `
    <div>
      <a [routerLink]="['/todos',todo().id]">Todo detail</a>
      <span>id: {{todo().id}}</span>
      <input type='checkbox' [checked]='todo().completed' />
      <span>{{ todo().task }}</span>
      <button class='mx-2' (click)="onDelete()">X</button>
    </div>
  `
})
export class TodoItem {
  readonly store = inject(TodoService);
  todo = input.required<Todo>();
  onDelete() {
    this.store.deleteTodo(this.todo().id);
  }
}
