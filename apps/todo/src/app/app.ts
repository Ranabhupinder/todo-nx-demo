import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AddEditTodo } from '../../features/add-edit-todo/add-edit-todo';
import { TodoList } from '../../features/todo-list/todo-list';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [ RouterModule, AddEditTodo, TodoList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'todo';
}
