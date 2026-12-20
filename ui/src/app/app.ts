import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { TodoApp } from './features/todos';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',

  imports: [ RouterOutlet, RouterLink],
})
export class App {
}
