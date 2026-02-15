import { ITodoRepository } from '../repositories/ITodoRepository';
import { Todo } from '../entities/Todo';

export class UpdateTodoUseCase {
    constructor(private todoRepository: ITodoRepository) { }

    async execute(id: string, todo: Partial<Todo>): Promise<Todo> {
        return this.todoRepository.updateTodo(id, todo);
    }
}
