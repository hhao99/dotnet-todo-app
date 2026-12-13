import { Component, input } from '@angular/core';
import { Todo} from './Todo';
@Component({
  selector: 'todo-item',
  template: `
    <div>
      <h3>{{ todo().task }}</h3>
    </div>
  `
})
export class TodoItem {
  todo = input.required<Todo>();
}
