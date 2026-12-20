import { Component, signal, inject} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TodoService } from './store';
import { Todo} from './Todo';
import { httpResource } from '@angular/common/http';
@Component({
  selector: 'todo-item',
  template: `
    <div>
      @if(todo.isLoading()) {
        <h3>Loading...</h3>
      }
      @else {
        @if(todo.hasValue()) {
          <h3>{{todo.value().task}}</h3>
        }
        @else {
          <h5>no content for {{id()}}</h5>
        }
      }
    </div>
  `
})
export class TodoDetail {

 readonly id = signal(-1);
 readonly route = inject(ActivatedRoute);
 todo = httpResource<Todo>(()=> `http://localhost:5200/api/v1/todos/${this.id()}`);

 ngOnInit() {
  this.id.set(Number.parseInt(this.route.snapshot.paramMap.get('id')!));
 }
}
