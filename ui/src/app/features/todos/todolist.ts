import { Component, input } from '@angular/core';
import { Todo } from './Todo';
import { TodoItem } from './todoitem';
@Component({
  selector: 'todo-list',
  template: `
    <div>
      @for (todo of todos(); track todo.id) {
        <todo-item [todo]="todo" />
      }
    </div>
  `,
  imports: [TodoItem],
})
export class TodoList {
  todos = input<Todo[]>();


}
