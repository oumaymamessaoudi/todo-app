import { createAction, props } from '@ngrx/store';
import { Task } from 'src/app/models/task.model';


export const loadTasks = createAction('[Tasks] Load Tasks', props<{ tasks: Task[] }>());

export const addTask = createAction('[Tasks] Add Task', props<{ task: Task }>());

export const updateTask = createAction('[Tasks] Update Task', props<{ id: string; changes: Partial<Task> }>());

export const deleteTask = createAction('[Tasks] Delete Task', props<{ id: string }>());

export const toggleTask = createAction('[Tasks] Toggle Task', props<{ id: string }>());

// Nettoyer toutes les tâches - in case of logout
export const clearTasks = createAction('[Tasks] Clear Tasks');
