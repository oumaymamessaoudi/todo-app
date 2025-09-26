export interface Task {
  id: string;
  userEmail: string;
  title: string;
  description?: string;
  priority: number;
  dueDate: string;
  completed: boolean;
  createdAt: string;
  updatedAt?: string;
}
