import { createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityAdapter, EntityState, Update } from '@ngrx/entity';
import * as TaskActions from './tasks.actions';
import { Task } from 'src/app/models/task.model';

export interface TasksState extends EntityState<Task> {
  loaded: boolean;
}

export const adapter: EntityAdapter<Task> = createEntityAdapter<Task>({
  selectId: (task: Task) => task.id
});

export const initialState: TasksState = adapter.getInitialState({
  loaded: false
});

export const tasksReducer = createReducer(
  initialState,
  on(TaskActions.loadTasks, (state, { tasks }) => adapter.setAll(tasks, { ...state, loaded: true })),
  on(TaskActions.addTask, (state, { task }) => adapter.addOne(task, state)),
  on(TaskActions.updateTask, (state, { id, changes }) => adapter.updateOne({ id, changes } as Update<Task>, state)),
  on(TaskActions.deleteTask, (state, { id }) => adapter.removeOne(id, state)),
  on(TaskActions.toggleTask, (state, { id }) => {
    const task = state.entities[id]; // TS comprend maintenant que c’est Task | undefined
    if (!task) return state;

    return adapter.updateOne(
      { id, changes: { completed: !task.completed } } as Update<Task>,
      state
    );
  }),
  on(TaskActions.clearTasks, (state) => adapter.removeAll({ ...state, loaded: false }))
);
