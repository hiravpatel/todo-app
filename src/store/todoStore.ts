import { create } from 'zustand';
import { Todo } from '../domain/entities/Todo';
import { GetTodosUseCase } from '../domain/usecases/GetTodosUseCase';
import { CreateTodoUseCase } from '../domain/usecases/CreateTodoUseCase';
import { UpdateTodoUseCase } from '../domain/usecases/UpdateTodoUseCase';
import { DeleteTodoUseCase } from '../domain/usecases/DeleteTodoUseCase';
import { TodoRepositoryImpl } from '../data/repositories/TodoRepositoryImpl';

const todoRepository = new TodoRepositoryImpl();
const getTodosUseCase = new GetTodosUseCase(todoRepository);
const createTodoUseCase = new CreateTodoUseCase(todoRepository);
const updateTodoUseCase = new UpdateTodoUseCase(todoRepository);
const deleteTodoUseCase = new DeleteTodoUseCase(todoRepository);

interface TodoState {
    todos: Todo[];
    isLoading: boolean;
    error: string | null;
    fetchTodos: (status?: string, priority?: string, search?: string) => Promise<void>;
    addTodo: (todo: Omit<Todo, 'id'>) => Promise<void>;
    updateTodo: (id: string, todo: Partial<Todo>) => Promise<void>;
    deleteTodo: (id: string) => Promise<void>;
}

export const useTodoStore = create<TodoState>((set, get) => ({
    todos: [],
    isLoading: false,
    error: null,

    fetchTodos: async (status, priority, search) => {
        set({ isLoading: true, error: null });
        try {
            const todos = await getTodosUseCase.execute(status, priority, search);
            set({ todos, isLoading: false });
        } catch (error: any) {
            set({ error: error.message || 'Failed to fetch todos', isLoading: false });
        }
    },

    addTodo: async (todo) => {
        set({ isLoading: true, error: null });
        try {
            const newTodo = await createTodoUseCase.execute(todo);
            set((state) => ({ todos: [...state.todos, newTodo], isLoading: false }));
        } catch (error: any) {
            set({ error: error.message || 'Failed to add todo', isLoading: false });
        }
    },

    updateTodo: async (id, todo) => {
        set({ isLoading: true, error: null });
        try {
            const updatedTodo = await updateTodoUseCase.execute(id, todo);
            set((state) => ({
                todos: state.todos.map((t) => (t.id === id ? updatedTodo : t)),
                isLoading: false,
            }));
        } catch (error: any) {
            set({ error: error.message || 'Failed to update todo', isLoading: false });
        }
    },

    deleteTodo: async (id) => {
        set({ isLoading: true, error: null });
        try {
            await deleteTodoUseCase.execute(id);
            set((state) => ({
                todos: state.todos.filter((t) => t.id !== id),
                isLoading: false,
            }));
        } catch (error: any) {
            set({ error: error.message || 'Failed to delete todo', isLoading: false });
        }
    },
}));
