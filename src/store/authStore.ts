import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../domain/entities/User';
import { LoginUseCase } from '../domain/usecases/LoginUseCase';
import { RegisterUseCase } from '../domain/usecases/RegisterUseCase';
import { AuthRepositoryImpl } from '../data/repositories/AuthRepositoryImpl';

// Dependency Injection (Manual for now)
const authRepository = new AuthRepositoryImpl();
const loginUseCase = new LoginUseCase(authRepository);
const registerUseCase = new RegisterUseCase(authRepository);

interface AuthState {
    token: string | null;
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    loadUser: () => Promise<void>;
    setFCMToken: (token: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    token: null,
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,

    login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const { user, token } = await loginUseCase.execute(email, password);
            await AsyncStorage.setItem('token', token);
            await AsyncStorage.setItem('user', JSON.stringify(user));
            set({ token, user, isAuthenticated: true, isLoading: false });
        } catch (error: any) {
            set({ error: error.message || 'Login failed', isLoading: false });
            throw error;
        }
    },

    register: async (name, email, password) => {
        set({ isLoading: true, error: null });
        try {
            const { user, token } = await registerUseCase.execute(name, email, password);
            await AsyncStorage.setItem('token', token);
            await AsyncStorage.setItem('user', JSON.stringify(user));
            set({ token, user, isAuthenticated: true, isLoading: false });
        } catch (error: any) {
            set({ error: error.message || 'Registration failed', isLoading: false });
            throw error;
        }
    },

    logout: async () => {
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('user');
        set({ token: null, user: null, isAuthenticated: false });
    },

    loadUser: async () => {
        const token = await AsyncStorage.getItem('token');
        const userStr = await AsyncStorage.getItem('user');
        if (token && userStr) {
            set({ token, user: JSON.parse(userStr), isAuthenticated: true });
        }
    },

    setFCMToken: async (token: string) => {
        try {
            await authRepository.storeFCMToken(token);
        } catch (error) {
            console.error("Failed to update FCM token", error);
        }
    }
}));
