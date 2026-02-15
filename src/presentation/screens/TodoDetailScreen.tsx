import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useTodoStore } from '../../store/todoStore';
import { Todo } from '../../domain/entities/Todo';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

const TodoDetailScreen = () => {
    const route = useRoute<any>();
    const navigation = useNavigation();
    const { addTodo, updateTodo, deleteTodo, isLoading } = useTodoStore();

    const existingTodo: Todo | undefined = route.params?.todo;
    const isEditing = !!existingTodo;

    const [title, setTitle] = useState(existingTodo?.title || '');
    const [description, setDescription] = useState(existingTodo?.description || '');
    const [priority, setPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH'>(existingTodo?.priority || 'MEDIUM');
    const [status, setStatus] = useState<'PENDING' | 'COMPLETED'>(existingTodo?.status || 'PENDING');

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Error', 'Title is required');
            return;
        }

        try {
            if (isEditing && existingTodo) {
                await updateTodo(existingTodo.id, {
                    title,
                    description,
                    priority,
                    status
                });
            } else {
                await addTodo({
                    title,
                    description,
                    priority,
                    status: 'PENDING'
                });
            }
            navigation.goBack();
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to save todo');
        }
    };

    const handleDelete = async () => {
        if (existingTodo) {
            Alert.alert(
                'Delete Todo',
                'Are you sure you want to delete this todo?',
                [
                    { text: 'Cancel', style: 'cancel' },
                    {
                        text: 'Delete', style: 'destructive', onPress: async () => {
                            await deleteTodo(existingTodo.id);
                            navigation.goBack();
                        }
                    }
                ]
            );
        }
    };

    const PriorityOption = ({ value, label, color }: { value: string, label: string, color: string }) => (
        <TouchableOpacity
            style={[
                styles.option,
                priority === value && { backgroundColor: color + '20', borderColor: color }
            ]}
            onPress={() => setPriority(value as any)}
        >
            <Text style={[styles.optionText, priority === value && { color: color }]}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.headerTitle}>{isEditing ? 'Edit Todo' : 'New Todo'}</Text>

            <Input
                label="Title"
                value={title}
                onChangeText={setTitle}
                placeholder="What needs to be done?"
            />

            <Input
                label="Description"
                value={description}
                onChangeText={setDescription}
                placeholder="Add details..."
                multiline
                numberOfLines={3}
                style={{ height: 100, textAlignVertical: 'top' }}
            />

            <Text style={styles.label}>Priority</Text>
            <View style={styles.row}>
                <PriorityOption value="LOW" label="Low" color="#2E7D32" />
                <PriorityOption value="MEDIUM" label="Medium" color="#EF6C00" />
                <PriorityOption value="HIGH" label="High" color="#C62828" />
            </View>

            {isEditing && (
                <>
                    <Text style={styles.label}>Status</Text>
                    <View style={styles.row}>
                        <TouchableOpacity
                            style={[styles.option, status === 'PENDING' && styles.activeOption]}
                            onPress={() => setStatus('PENDING')}
                        >
                            <Text style={[styles.optionText, status === 'PENDING' && { color: '#6C63FF' }]}>Pending</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.option, status === 'COMPLETED' && styles.activeOption]}
                            onPress={() => setStatus('COMPLETED')}
                        >
                            <Text style={[styles.optionText, status === 'COMPLETED' && { color: '#6C63FF' }]}>Completed</Text>
                        </TouchableOpacity>
                    </View>
                </>
            )}

            <View style={styles.spacer} />

            <Button
                title={isEditing ? "Update Todo" : "Create Todo"}
                onPress={handleSave}
                loading={isLoading}
            />

            {isEditing && (
                <Button
                    title="Delete Todo"
                    onPress={handleDelete}
                    variant="danger"
                    style={{ marginTop: 16 }}
                />
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    content: {
        padding: 24,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        color: '#333',
        marginBottom: 8,
        fontWeight: '500',
        marginLeft: 4,
        marginTop: 8,
    },
    row: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    option: {
        flex: 1,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        alignItems: 'center',
        marginRight: 8,
    },
    activeOption: {
        borderColor: '#6C63FF',
        backgroundColor: '#6C63FF20',
    },
    optionText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#666',
    },
    spacer: {
        height: 24,
    },
});

export default TodoDetailScreen;
