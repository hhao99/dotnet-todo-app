import { Component, input, inject} from '@angular/core';
import { RouterLink } from '@angular/router';

//materials
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { TodoService } from './store';
import { Todo} from './Todo';
@Component({
  selector: 'todo-item',
  imports: [ RouterLink, MatButtonModule, MatListModule, MatIconModule],
  template: `
    <mat-list-item  >
      <div class='flex justify-between items-center border bg-slate-100 border-amber-200 rounded-2xl'>
        <input type='checkbox' [checked]='todo().completed' />
        <span>id: {{todo().id}}</span>
        <a [routerLink]="['/todos',todo().id]">
          <span>{{ todo().task }}</span>
        </a>
        <button mat-icon-button  color='warning' (click)="onDelete()">
          <mat-icon>delete</mat-icon>
        </button>
      </div>
    </mat-list-item>
  `
})
export class TodoItem {
  readonly store = inject(TodoService);
  todo = input.required<Todo>();
  onDelete() {
    this.store.deleteTodo(this.todo().id);
  }
}
