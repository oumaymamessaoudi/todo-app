import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Task } from 'src/app/models/task.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']

})
export class TaskFormComponent implements OnInit {
  @Input() initial?: Partial<Task>;
  @Output() submitTask = new EventEmitter<Partial<Task>>();
  minDate!: string;

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0]; // yyyy-MM-dd

    this.form = this.fb.group({
      title: [this.initial?.title || '', [Validators.required, Validators.maxLength(100)]],
      description: [this.initial?.description || ''],
      priority: [this.initial?.priority ?? 3, [Validators.required, Validators.min(1), Validators.max(5)]],
      dueDate: [this.initial?.dueDate || '', Validators.required]
    });
  }


  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitTask.emit(this.form.value);
    this.form.reset({ priority: 3 });
  }

}
