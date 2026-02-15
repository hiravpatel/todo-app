import { ITodoRepository } from '../repositories/ITodoRepository';

export class DeleteTodoUseCase {
    constructor(private todoRepository: ITodoRepository) { }

    async execute(id: string): Promise<void> {
        return this.todoRepository.deleteTodo(id);
    }
}
