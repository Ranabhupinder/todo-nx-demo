import { Component, inject, signal,effect  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { customTodoValidator } from '../../validators/custom-todo.validator';
import { Router } from '@angular/router';
//import { TodoStateService } from '../../src/app/signals/todo.signal';
import { TodoStateService } from 'todo/src/lib/data-access/todo-state.service';


@Component({
  selector: 'app-add-edit-todo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-edit-todo.html',
  styleUrl: './add-edit-todo.css',
})
export class AddEditTodo {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private todoState = inject(TodoStateService);

  todoForm: FormGroup;
  isEditMode = signal(false);
  selected = this.todoState.selectedTodo;

 constructor() {
  this.todoForm = this.fb.group({
    title: ['', [Validators.required, customTodoValidator()]],
    description: ['', Validators.required],
     completed: [false],
  });

  effect(() => {
    const selectedValue = this.selected();
    if (selectedValue) {
      this.isEditMode.set(true);
      this.todoForm.patchValue(selectedValue);
    }
  });
}
                              
 onSubmit() {
    if (this.todoForm.invalid) return;

    const formData = this.todoForm.value;

    if (this.isEditMode()) {
      console.log('Updating todo:', formData);
      this.todoState.updateTodo({ ...this.selected()!, ...formData,completed: false,  });
    } else {
      const newTodo = {
        id: Date.now(),
        title: formData.title,
        description: formData.description,
        completed: false,
      };
      this.todoState.addTodo(newTodo);
    }

    this.todoState.resetSelectedTodo();
    this.router.navigate(['/']);
  }


}
