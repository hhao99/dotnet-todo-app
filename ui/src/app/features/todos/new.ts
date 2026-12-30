import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { Router } from '@angular/router';

// material component
import { MatFormField } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Todo } from './Todo';
import { TodoService } from './store';
@Component({
  selector: 'todo-new',
  imports: [FormRoot, FormField,MatFormField, MatInputModule],
  template:`
    @if(store.addTodoError()) {
      <div>Error: @store.addTodoError()</div>
    }
    @if(store.addTodoLoading()) {
      <div>Adding todo...</div>
    }
    @else {
    <form [formRoot]="todoForm" (submit)="onSubmit($event)">
      <mat-form-field>
      <mat-label>new task:</mat-label>
        <input matInput [formField]="todoForm.task"  placeholder="new task ...">
    </mat-form-field>
    </form>
    }
  `
})
export class NewTodo {
  store = inject(TodoService);
  router = inject(Router);
  todoModel = signal<Todo>({ id: 0, task: '', completed: false });
  todoForm = form(this.todoModel);


  onSubmit(event: Event) {
    event.preventDefault();
    const task = this.todoModel().task;
    this.store.addTodo(task);
    this.todoModel.set({ id: 0, task: '', completed: false });
    this.router.navigate(['/todos/list']);
  }
}
