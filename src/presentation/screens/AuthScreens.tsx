import React, { useState } from 'react';
import { View, Text, Button, TextInput, StyleSheet, Alert } from 'react-native';
import { AuthRepositoryImpl } from '../../data/repositories/AuthRepositoryImpl';
import { useAuthStore } from '../../store/authStore';

const authRepo = new AuthRepositoryImpl();

export const LoginScreen = ({ navigation }: any) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const login = useAuthStore((state) => state.login);

    const handleLogin = async () => {
        try {
            const res = await authRepo.login(email, password);
            login(res.data.token, res.data.user);
        } catch (e) {
            console.error(e);
            Alert.alert('Login Failed');
        }
    };

    return (
        <View style={styles.container}>
            <Text>Login</Text>
            <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
            <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
            <Button title="Login" onPress={handleLogin} />
            <Button title="Go to Register" onPress={() => navigation.navigate('Register')} />
        </View>
    );
};

export const RegisterScreen = ({ navigation }: any) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    const handleRegister = async () => {
        try {
            await authRepo.register(email, password, name);
            Alert.alert('Registered! Please login.');
            navigation.goBack();
        } catch (e) {
            console.error(e);
            Alert.alert('Registration Failed');
        }
    };

    return (
        <View style={styles.container}>
            <Text>Register</Text>
            <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} />
            <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
            <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
            <Button title="Register" onPress={handleRegister} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20 },
    input: { borderWidth: 1, marginBottom: 10, padding: 8 }
});
