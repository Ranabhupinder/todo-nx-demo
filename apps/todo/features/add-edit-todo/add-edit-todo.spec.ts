import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddEditTodo } from './add-edit-todo';

describe('AddEditTodo', () => {
  let component: AddEditTodo;
  let fixture: ComponentFixture<AddEditTodo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditTodo],
    }).compileComponents();

    fixture = TestBed.createComponent(AddEditTodo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
