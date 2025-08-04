import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TodoStateService } from 'todo/src/lib/data-access/todo-state.service';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
  private todoState = inject(TodoStateService);
  readonly todos = this.todoState.todos; // keep this for template signal access


 delete(id: number) {
    console.log('Deleting todo with ID:', id);
  this.todoState.deleteTodo(id);
}

toggle(id: number) {
  this.todoState.toggleComplete(id);
}
edit(id: number) {
  console.log('Received ID to edit:', id); // 👈 add this
  const todo = this.todoState.todos().find(t => t.id === id);
  if (todo) {
    console.log('Editing Todo:', todo);
    this.todoState.selectedTodo.set(todo);
  } else {
    console.warn('Todo not found for ID:', id);
  }
}

}
