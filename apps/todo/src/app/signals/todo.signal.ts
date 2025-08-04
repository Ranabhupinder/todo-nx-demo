import { Injectable, signal, effect } from '@angular/core';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const localStorageKey = 'todo-list';

function loadTodos(): Todo[] {
  const data = localStorage.getItem(localStorageKey);
  return data ? JSON.parse(data) : [];
}

@Injectable({ providedIn: 'root' })
export class TodoStateService {
  todos = signal<Todo[]>(loadTodos());
  selectedTodo = signal<Todo | null>(null);

  constructor() {
    effect(() => {
      localStorage.setItem(localStorageKey, JSON.stringify(this.todos()));
    });
  }

  addTodo(todo: Todo) {
    this.todos.update(t => [...t, todo]);
  }

  deleteTodo(id: number) {
    this.todos.update(t => t.filter(todo => todo.id !== id));
  }

  toggleComplete(id: number) {
    this.todos.update(t =>
      t.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  updateTodo(updated: Todo) {
    this.todos.update(current =>
      current.map(t => (t.id === updated.id ? updated : t))
    );
  }

  resetSelectedTodo() {
    this.selectedTodo.set(null);
  }
}
