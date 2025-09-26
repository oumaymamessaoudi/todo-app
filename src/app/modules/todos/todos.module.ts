import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TodosRoutingModule } from './todos-routing.module';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskItemComponent } from './components/task-item/task-item.component';
import {StoreModule} from "@ngrx/store";
import {ReactiveFormsModule} from "@angular/forms";
import {tasksReducer} from "./store/tasks.reducer";


@NgModule({
  declarations: [
    TodoListComponent,
    TaskFormComponent,
    TaskItemComponent
  ],
  imports: [
    CommonModule,
    TodosRoutingModule,
    ReactiveFormsModule,
    StoreModule.forFeature('tasks', tasksReducer)

  ]
})
export class TodosModule { }
