import type { Task, Session, StatsData, ApiResponse } from '../../shared/types';

const API_BASE = '/api';

async function request<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });
    return await response.json();
  } catch (error) {
    return { success: false, message: '网络请求失败' };
  }
}

export const taskApi = {
  getAll: () => request<Task[]>('/tasks'),
  create: (name: string) => request<Task>('/tasks', {
    method: 'POST',
    body: JSON.stringify({ name }),
  }),
  update: (id: string, data: Partial<Task>) => request<Task>(`/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: string) => request(`/tasks/${id}`, { method: 'DELETE' }),
};

export const sessionApi = {
  getAll: (taskId?: string) => request<Session[]>(`/sessions${taskId ? `?taskId=${taskId}` : ''}`),
  create: (data: Omit<Session, '_id' | 'createdAt'>) => request<Session>('/sessions', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

export const statsApi = {
  getDaily: () => request<StatsData[]>('/stats/daily'),
  getWeekly: () => request<StatsData[]>('/stats/weekly'),
};
