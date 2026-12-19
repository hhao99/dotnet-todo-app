import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { Todo } from './Todo';
import { TodoService } from './store';
@Component({
  selector: 'todo-edit',
  template:`
    @if(store.addTodoError()) {
      <div>Error: @store.addTodoError()</div>
    }
    @if(store.addTodoLoading()) {
      <div>Adding todo...</div>
    }
    @else {
    <form [formRoot]="todoForm" (submit)="onSubmit($event)">
      <label>Task:
        <input [formField]="todoForm.task"/>
      </label>
      <label>Completed?:
        <input type='checkbox' [formField]="todoForm.completed"/>
      </label>
      <button type="submit">Save</button>
    </form>
    }
  `,
  imports: [FormRoot, FormField]
})
export class EditTodo {
  store = inject(TodoService);
  todoModel = signal<Todo>({id: 0, task: '', completed: false});
  todoForm = form(this.todoModel);
  onSubmit(event: Event) {
    event.preventDefault();
    const todo = this.todoModel()
    if (todo.task?.length > 4 ) {
      this.store.updateTodo(todo.id, todo);
    }
  }
}
