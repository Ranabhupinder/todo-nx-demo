import { Route } from '@angular/router';
import { AddEditTodo } from '../../features/add-edit-todo/add-edit-todo';
import { TodoList } from '../../features/todo-list/todo-list';

export const appRoutes: Route[] = [
  {
    path: '',
    children: [
      { path: '', component: TodoList },
      { path: 'add', component: AddEditTodo },
    ],
  },
];
