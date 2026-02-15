import { ITodoRepository } from '../repositories/ITodoRepository';
import { Todo } from '../entities/Todo';

export class CreateTodoUseCase {
    constructor(private todoRepository: ITodoRepository) { }

    async execute(todo: Omit<Todo, 'id'>): Promise<Todo> {
        return this.todoRepository.createTodo(todo);
    }
}
