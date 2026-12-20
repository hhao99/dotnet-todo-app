import { Component,signal, inject} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TodoService } from './store';
import { Todo} from './Todo';
@Component({
  selector: 'todo-item',
  template: `
    <div>
      <h1>todo detail:</h1>
      <!-- <input type='checkbox' [checked]='todo().completed' />
      <span>{{ todo().task }}</span>
      <button class='mx-2' (click)="onDelete()">X</button>
      <button (click)="onSelect()">S</button> -->
    </div>
  `
})
export class TodoDetail {
  readonly store = inject(TodoService);
  readonly route = inject(ActivatedRoute);

  readonly id = signal<number|null>(null);
  readonly todo = signal<Todo|null>(null);

  constructor() {
    this.route.params.subscribe( (params) => {
      this.id.set(params['id']);
      console.log(this.id());
    })
  }

  onDelete() {
    this.store.deleteTodo(this.id());
  }
}
