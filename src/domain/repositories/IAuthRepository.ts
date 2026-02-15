import { User } from '../entities/User';

export interface IAuthRepository {
    login(email: string, password: string): Promise<{ user: User; token: string }>;
    register(name: string, email: string, password: string): Promise<{ user: User; token: string }>; // Assuming register returns the same as login or similar
    storeFCMToken(token: string): Promise<void>;
}
