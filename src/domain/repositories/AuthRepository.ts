export interface AuthRepository {
    login(email: string, password: string): Promise<any>;
    register(email: string, password: string, name: string): Promise<any>;
    storeFcmToken(token: string): Promise<void>;
}
