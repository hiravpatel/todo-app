import { ITodoRepository } from '../repositories/ITodoRepository';
import { Todo } from '../entities/Todo';

export class GetTodosUseCase {
    constructor(private todoRepository: ITodoRepository) { }

    async execute(status?: string, priority?: string, search?: string): Promise<Todo[]> {
        return this.todoRepository.getTodos(status, priority, search);
    }
}
