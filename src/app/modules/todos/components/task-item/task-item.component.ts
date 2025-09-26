import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { Task } from 'src/app/models/task.model';

@Component({
  selector: 'app-task-item',
  templateUrl: './task-item.component.html',
  styleUrls: ['./task-item.component.css']
})
export class TaskItemComponent implements OnInit, OnChanges {
  @Input() task!: Task;
  @Output() toggle = new EventEmitter<string>();
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();

  isOverdue: boolean = false;

  ngOnInit() {
    this.checkIfOverdue();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['task']) {
      this.checkIfOverdue();
    }
  }

  private checkIfOverdue() {
    if (this.task && this.task.dueDate && !this.task.completed) {
      const today = new Date();
      const dueDate = new Date(this.task.dueDate);

      today.setHours(0, 0, 0, 0);
      dueDate.setHours(0, 0, 0, 0);

      this.isOverdue = dueDate < today;
    } else {
      this.isOverdue = false;
    }
  }

  onToggle() {
    this.toggle.emit(this.task.id);
  }

  onEdit() {
    this.edit.emit(this.task);
  }

  onDelete() {
    this.delete.emit(this.task.id);
  }
}
