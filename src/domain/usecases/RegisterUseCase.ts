import { IAuthRepository } from '../repositories/IAuthRepository';
import { User } from '../entities/User';

export class RegisterUseCase {
    constructor(private authRepository: IAuthRepository) { }

    async execute(name: string, email: string, password: string): Promise<{ user: User; token: string }> {
        return this.authRepository.register(name, email, password);
    }
}
