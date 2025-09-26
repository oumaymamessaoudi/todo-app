import { createFeatureSelector, createSelector } from '@ngrx/store';
import { adapter, TasksState } from './tasks.reducer';
import { Task } from 'src/app/models/task.model';

export const selectTasksState = createFeatureSelector<TasksState>('tasks');

const { selectAll, selectEntities } = adapter.getSelectors();

export const selectAllTasks = createSelector(
  selectTasksState,
  (state: TasksState) => selectAll(state)
);

export const selectPendingTasks = createSelector(
  selectAllTasks,
  (tasks: Task[]) => tasks.filter((t: Task) => !t.completed)
);

export const selectCompletedTasks = createSelector(
  selectAllTasks,
  (tasks: Task[]) => tasks.filter((t: Task) => t.completed)
);

export const selectTasksByUser = (email: string | null) =>
  createSelector(selectAllTasks, (tasks: Task[]) =>
    tasks.filter((t: Task) => t.userEmail === email)
  );
