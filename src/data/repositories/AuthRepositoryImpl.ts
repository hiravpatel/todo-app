import { IAuthRepository } from '../../domain/repositories/IAuthRepository';
import { User } from '../../domain/entities/User';
import apiClient from '../api/apiClient';

export class AuthRepositoryImpl implements IAuthRepository {
    async login(email: string, password: string): Promise<{ user: User; token: string }> {
        const response = await apiClient.post('/auth/login', { email, password });
        // Assuming the backend returns { token, user } or similar. Adjust based on actual API response.
        // Based on swagger: 200 OK.
        // I need to verify what the backend actually returns. 
        // Generically assuming it returns a token and user details.
        // If not, I might need to fetch user details separately or decode token.
        // For now, let's assume standard response structure.
        return response.data;
    }

    async register(name: string, email: string, password: string): Promise<{ user: User; token: string }> {
        const response = await apiClient.post('/auth/register', { name, email, password });
        return response.data;
    }

    async storeFCMToken(token: string): Promise<void> {
        await apiClient.post('/auth/fcm-token', { fcmToken: token });
    }
}
