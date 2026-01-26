import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ToDo } from '../models/todo-model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private apiUrl: string = "http://localhost:3000/todos";

  constructor(private http:   HttpClient){}

  addToDo(todo: Omit<ToDo, 'id'>): Observable<ToDo> {
    return this.http.post<ToDo>(this.apiUrl, todo);
  }

  getToDo(): Observable<ToDo[]> {
    return this.http.get<ToDo[]>(this.apiUrl);
  }

  updateToDo(todo: ToDo): Observable<ToDo> {
    return this.http.put<ToDo>(`${this.apiUrl}/${todo.id}`, todo);
  }

  deleteToDo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}
