import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { TodoApp } from './features/todos';

@Component({
  selector: 'app-root',
<<<<<<< HEAD
  template: `
    <div class='min-h-screen bg-slate-100 px-6 py-12 sm:py-3'>
      <div header class='flex justify-between'>
      <h3>Todo Example</h3>
      <nav class='flex gap-2'>
        <a routerLink=''>Home</a>
        <a routerLink='todo'>Todo</a>
      </nav>
      </div>
      <main class='flex mx-4'>
        <router-outlet />
      </main>
      <footer>
        <h3> Todo example by Eric Hao </h3>
      </footer>
    </div>
  `,
=======
  templateUrl: './app.html',
>>>>>>> 1eb6900a899e4fe9708f079ae9feb19fdcb4579e
  imports: [ RouterOutlet, RouterLink],
})
export class App {
}
