import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../../store/authStore';
import { useNavigation } from '@react-navigation/native';

const SplashScreen = () => {
    const { loadUser, isAuthenticated } = useAuthStore();
    const navigation = useNavigation<any>();

    useEffect(() => {
        const init = async () => {
            await loadUser();
        };
        init();
    }, []);

    useEffect(() => {
        // Minimal delay to show splash
        const timeout = setTimeout(() => {
            if (isAuthenticated) {
                navigation.replace('Dashboard');
            } else {
                navigation.replace('Login');
            }
        }, 1500);

        return () => clearTimeout(timeout);
    }, [isAuthenticated, navigation]);

    return (
        <View style={styles.container}>
            <Text style={styles.logo}>TodoApp</Text>
            <ActivityIndicator size="large" color="#6C63FF" style={styles.loader} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    logo: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#6C63FF',
        marginBottom: 20,
        letterSpacing: 2,
    },
    loader: {
        marginTop: 20,
    },
});

export default SplashScreen;
