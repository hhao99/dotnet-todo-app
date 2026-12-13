import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { Todo } from './Todo';
import { TodoService } from './service';
@Component({
  selector: 'todo-new',
  template:`
    <form [formRoot]="todoForm" (submit)="onSubmit($event)">
      <label>new task:
        <input [formField]="todoForm.task"/>
        <button type="submit">Add Task</button>
      </label>
    </form>
  `,
  imports: [FormRoot, FormField]
})
export class NewTodo {
  todo_service = inject(TodoService);
  todoModel = signal<Todo>({ id: 0, task: '', completed: false });
  todoForm = form(this.todoModel);


  onSubmit(event: Event) {
    event.preventDefault();
    const task = this.todoModel().task;
    if (task) {
      this.todo_service.addTodo(task);
    }
    this.todoModel.set({ id: 0, task: '', completed: false });
  }
}
