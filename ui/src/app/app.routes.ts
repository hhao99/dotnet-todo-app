import { Routes } from '@angular/router';
import { Home } from './home';
import { TodoApp, TodoList, TodoDetail, NewTodo, EditTodo } from './features/todos';
export const routes: Routes = [
    { path: '', component: Home },
    {
        path: 'todos',
        children: [
            { path: '', component: TodoApp },
            { path: 'list', component: TodoList},
            { path: 'new', component: NewTodo},
            { path: ':id/edit', component: EditTodo},
            { path: ':id', component: TodoDetail}
        ]
    }
];
