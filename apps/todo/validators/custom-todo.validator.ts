import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function customTodoValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const forbidden = ['test', 'demo'].some(word =>
      control.value?.toLowerCase().includes(word)
    );
    return forbidden ? {  required: true,forbiddenWord: 'Invalid word in title' } : null;
  };
}
