import messaging from '@react-native-firebase/messaging';
import { useAuthStore } from '../store/authStore';
import { Alert } from 'react-native';

class NotificationService {
    async requestUserPermission() {
        const authStatus = await messaging().requestPermission();
        const enabled =
            authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
            authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        if (enabled) {
            console.log('Authorization status:', authStatus);
            this.getFCMToken();
        }
    }

    async getFCMToken() {
        try {
            const fcmToken = await messaging().getToken();
            if (fcmToken) {
                console.log('FCM Token:', fcmToken);
                await useAuthStore.getState().setFCMToken(fcmToken);
            }
        } catch (error) {
            console.error('Error getting FCM token:', error);
        }
    }

    init() {
        this.requestUserPermission();

        messaging().onTokenRefresh(async (token) => {
            await useAuthStore.getState().setFCMToken(token);
        });

        // Foreground message handler
        messaging().onMessage(async (remoteMessage) => {
            Alert.alert(
                remoteMessage.notification?.title || 'New Notification',
                remoteMessage.notification?.body || ''
            );
        });

        // Background handler is set in App.tsx or index.js often, but can be here if called early
        messaging().setBackgroundMessageHandler(async (remoteMessage) => {
            console.log('Message handled in the background!', remoteMessage);
        });
    }
}

export const notificationService = new NotificationService();
