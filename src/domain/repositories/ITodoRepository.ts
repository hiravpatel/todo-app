import { Todo } from '../entities/Todo';

export interface ITodoRepository {
    getTodos(status?: string, priority?: string, search?: string): Promise<Todo[]>;
    getTodoById(id: string): Promise<Todo>;
    createTodo(todo: Omit<Todo, 'id'>): Promise<Todo>;
    updateTodo(id: string, todo: Partial<Todo>): Promise<Todo>;
    deleteTodo(id: string): Promise<void>;
}
