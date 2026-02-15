import { ITodoRepository } from '../../domain/repositories/ITodoRepository';
import { Todo } from '../../domain/entities/Todo';
import apiClient from '../api/apiClient';

export class TodoRepositoryImpl implements ITodoRepository {
    async getTodos(status?: string, priority?: string, search?: string): Promise<Todo[]> {
        const params: any = {};
        if (status) params.status = status;
        if (priority) params.priority = priority;
        if (search) params.search = search;

        const response = await apiClient.get('/todo', { params });
        return response.data;
    }

    async getTodoById(id: string): Promise<Todo> {
        const response = await apiClient.get(`/todo/${id}`);
        return response.data;
    }

    async createTodo(todo: Omit<Todo, 'id'>): Promise<Todo> {
        const response = await apiClient.post('/todo', todo);
        return response.data;
    }

    async updateTodo(id: string, todo: Partial<Todo>): Promise<Todo> {
        const response = await apiClient.put(`/todo/${id}`, todo);
        return response.data;
    }

    async deleteTodo(id: string): Promise<void> {
        await apiClient.delete(`/todo/${id}`);
    }
}
