import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { TodoApp } from './features/todos';

@Component({
  selector: 'app-root',
  template: `
    <div class='m-1 p-1 bg-blue-100 min-h-screen'>
      <div>
      <h3>Todo Example</h3>
      <nav>
        <a routerLink=''>Home</a>
        <a routerLink='todo'>Todo</a>
      </nav>
      </div>
      <main>
        <router-outlet />
      </main>
      <footer>
        <h3> Todo example by Eric Hao </h3>
      </footer>
    </div>
  `,
  imports: [ RouterOutlet, RouterLink],
})
export class App {
}
