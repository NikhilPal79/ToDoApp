import { Component, inject, OnInit, signal } from '@angular/core';
import { TodosService } from '../services/todos';
import { Todo } from '../model/todo.type';
import { catchError } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-todos',
  styleUrl: './todos.scss',
  templateUrl: './todos.html',
})
export class Todos implements OnInit {
  
  todoService = inject(TodosService);
  todoItems = signal<Array<Todo>>([]);

  ngOnInit(): void {
    this.todoService.getTodosFromAPI()
    .pipe(
      catchError((error) => {
      console.log(error);
      throw error; // Return an empty array in case of error
    })).subscribe((todos) => {
      this.todoItems.set(todos);
    });
  }
}
