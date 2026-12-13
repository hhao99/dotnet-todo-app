import { Component, signal } from '@angular/core';
import { TodoApp } from './features/todos';

@Component({
  selector: 'app-root',
  template: `<todo-app />`,
  imports: [ TodoApp],
})
export class App {
}
