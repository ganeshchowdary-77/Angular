import { CommonModule } from '@angular/common';
import { Component, signal, WritableSignal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo-service';
import { ToDo } from '../../models/todo-model';
import { compileClassDebugInfo } from '@angular/compiler';

@Component({
  selector: 'app-todo-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
  private todoService: TodoService = inject(TodoService);
  todos: WritableSignal<ToDo[]> = signal<ToDo[]>([]);

  newToDoTitle: string = "";

  //Editing state
  editingId: WritableSignal<number | null> = signal<number | null>(null);
  editTitle: string = "";

  constructor() {
    this.loadToDo();
  }

  loadToDo(): void {
    this.todoService.getToDo().subscribe(todos => {
      this.todos.set(todos);
    });
  }

  addToDo(): void {
    if (this.newToDoTitle.trim()){
      const newToDo = {
        title: this.newToDoTitle.trim(),
        completed: false
      };

      this.todoService.addToDo(newToDo).subscribe(() => {
        this.loadToDo();
        this.newToDoTitle = "";
      });
    }
  }

  toggleToDo(todo: ToDo): void {
    const updatedToDo = {
      ...todo,
      completed: !todo.completed
    };

    this.todoService.updateToDo(updatedToDo).subscribe(() => {
      this.loadToDo();
    });
  }

  deleteToDo(id: number): void {
    this.todoService.deleteToDo(id).subscribe(() => {
      this.loadToDo();
    });
  }

  //editing methods
  startEdit(todo: ToDo) {
      this.editingId.set(todo.id!);
      this.editTitle = todo.title;
  }

  saveEdit(id: number) {
    if (this.editTitle.trim()){
      const updatedToDo = {
        id,
        title: this.editTitle.trim(),
        completed: this.todos().find(t => t.id === id)?.completed || false
      };
      this.todoService.updateToDo(updatedToDo).subscribe(() => {
        this.loadToDo();
        this.editingId.set(null);
      });
    }else{
      this.cancelEdit();
    }
  }

  cancelEdit(){
    this.editingId.set(null);
    this.editTitle = "";
  }

}

