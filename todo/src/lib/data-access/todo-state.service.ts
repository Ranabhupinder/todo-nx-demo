import { Injectable, signal, effect } from '@angular/core';

export interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

const localStorageKey = 'todo-list';

function getTodosFromLocalStorage(): Todo[] {
  const data = localStorage.getItem(localStorageKey);
  return data ? JSON.parse(data) : [];
}

@Injectable({ providedIn: 'root' })
export class TodoStateService {
  readonly todos = signal<Todo[]>(getTodosFromLocalStorage());
  readonly selectedTodo = signal<Todo | null>(null);

  constructor() {
    // Auto-sync todos to localStorage on any change
    effect(() => {
      localStorage.setItem(localStorageKey, JSON.stringify(this.todos()));
    });
  }

  /** Add a new todo */
  addTodo(todo: Todo) {
    this.todos.update(t => [...t, todo]);
  }

  /** Delete a todo by ID */
  deleteTodo(id: number) {
    this.todos.update(t => t.filter(todo => todo.id !== id));
  }

  /** Toggle completion status */
  toggleComplete(id: number) {
    this.todos.update(t =>
      t.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  /** Update an existing todo */
updateTodo(updatedTodo: Todo) {
  const currentTodos = this.todos();
  const updatedTodos = currentTodos.map(todo =>
    todo.id === updatedTodo.id ? updatedTodo : todo
  );
  this.todos.set(updatedTodos);
}



  /** Reset selected todo (e.g. after edit form closed) */
  resetSelectedTodo() {
    this.selectedTodo.set(null);
  }

  /** Set selected todo for editing */
  selectTodo(todo: Todo) {
    this.selectedTodo.set(todo);
  }
}
