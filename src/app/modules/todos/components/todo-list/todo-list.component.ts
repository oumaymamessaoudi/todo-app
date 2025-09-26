import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Task } from 'src/app/models/task.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { addTask, deleteTask, toggleTask, updateTask, clearTasks } from '../../store/tasks.actions';
import { selectTasksByUser } from '../../store/tasks.selectors';
import {Router} from "@angular/router";

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']

})
export class TodoListComponent implements OnInit {
  tasks$: Observable<Task[]> = new Observable();
  editingTask?: Task;

  constructor(private store: Store, public auth: AuthService, private router: Router) {}

  ngOnInit() {
    const email = this.auth.getCurrentEmail();
    this.tasks$ = this.store.select(selectTasksByUser(email));
  }

  addTaskHandler(taskData: Partial<Task>) {
    const email = this.auth.getCurrentEmail();
    if (!email) return;

    const task: Task = {
      id: crypto.randomUUID(),
      userEmail: email,
      title: taskData.title!,
      description: taskData.description || '',
      priority: taskData.priority || 3,
      dueDate: taskData.dueDate!,
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.store.dispatch(addTask({ task }));
  }

  toggleTaskHandler(id: string) { this.store.dispatch(toggleTask({ id })); }
  deleteTaskHandler(id: string) { this.store.dispatch(deleteTask({ id })); }
  editTaskHandler(task: Task) { this.editingTask = task; }

  updateTaskHandler(updatedData: Partial<Task>) {
    if (!this.editingTask) return;
    this.store.dispatch(updateTask({ id: this.editingTask.id, changes: updatedData }));
    this.editingTask = undefined;
  }

  logout() {
    this.store.dispatch(clearTasks());
    this.auth.logout();
    this.router.navigate(['/auth/login']); // ← redirection vers le login

  }
}
