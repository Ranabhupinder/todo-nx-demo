import { TestBed } from '@angular/core/testing';

import { CustomTodo } from './custom-todo';

describe('CustomTodo', () => {
  let service: CustomTodo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomTodo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
