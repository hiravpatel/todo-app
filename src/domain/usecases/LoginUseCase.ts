import { IAuthRepository } from '../repositories/IAuthRepository';
import { User } from '../entities/User';

export class LoginUseCase {
    constructor(private authRepository: IAuthRepository) { }

    async execute(email: string, password: string): Promise<{ user: User; token: string }> {
        return this.authRepository.login(email, password);
    }
}
