export interface Task {
  _id: string;
  name: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Session {
  _id: string;
  taskId: string;
  taskName: string;
  startTime: string;
  endTime: string;
  duration: number;
  interruptions: number;
  completed: boolean;
  createdAt: string;
}

export interface StatsData {
  name: string;
  value: number;
  color: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}
