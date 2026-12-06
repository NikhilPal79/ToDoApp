import { inject, Service } from '@angular/core';
import { Todo } from '../model/todo.type';
import { HttpClient } from '@angular/common/http';

@Service()
export class TodosService {
    httpClient = inject(HttpClient);
    
getTodosFromAPI() {
    return this.httpClient.get<Todo[]>('https://jsonplaceholder.typicode.com/todos');
}
}
