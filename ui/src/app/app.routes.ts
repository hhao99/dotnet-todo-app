import { Routes } from '@angular/router';
import { Home } from './home';
import { TodoApp } from './features/todos';
export const routes: Routes = [
    { path: '', component: Home },  
    { path: 'todo', component: TodoApp }
];
