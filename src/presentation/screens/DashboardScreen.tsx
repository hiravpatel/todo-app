import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTodoStore } from '../../store/todoStore';
import { useAuthStore } from '../../store/authStore';
import { Todo } from '../../domain/entities/Todo';
import { Button } from '../components/Button';

const DashboardScreen = () => {
    const navigation = useNavigation<any>();
    const { todos, fetchTodos, isLoading, deleteTodo } = useTodoStore();
    const { logout, user } = useAuthStore();
    const [refreshing, setRefreshing] = useState(false);
    const [filterStatus, setFilterStatus] = useState<string | undefined>(undefined);

    useEffect(() => {
        fetchTodos();
    }, []);

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchTodos(filterStatus);
        setRefreshing(false);
    };

    const handleDelete = async (id: string) => {
        await deleteTodo(id);
    };

    const handleLogout = async () => {
        await logout();
        navigation.replace('Login');
    };

    const renderTodoItem = ({ item }: { item: Todo }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('TodoDetail', { todo: item })}
        >
            <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <View style={[
                    styles.badge,
                    { backgroundColor: item.priority === 'HIGH' ? '#FFCDD2' : item.priority === 'MEDIUM' ? '#FFE0B2' : '#C8E6C9' }
                ]}>
                    <Text style={[
                        styles.badgeText,
                        { color: item.priority === 'HIGH' ? '#C62828' : item.priority === 'MEDIUM' ? '#EF6C00' : '#2E7D32' }
                    ]}>{item.priority}</Text>
                </View>
            </View>
            <Text style={styles.cardDescription} numberOfLines={2}>{item.description}</Text>
            <View style={styles.cardFooter}>
                <Text style={[
                    styles.statusText,
                    { color: item.status === 'COMPLETED' ? '#2E7D32' : '#F57C00' }
                ]}>{item.status}</Text>
                {item.dueDate && (
                    <Text style={styles.dateText}>{new Date(item.dueDate).toLocaleDateString()}</Text>
                )}
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.greeting}>Hello, {user?.name || 'User'}</Text>
                <TouchableOpacity onPress={handleLogout}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.filters}>
                <TouchableOpacity
                    style={[styles.filterChip, !filterStatus && styles.activeChip]}
                    onPress={() => { setFilterStatus(undefined); fetchTodos(); }}
                >
                    <Text style={[styles.filterText, !filterStatus && styles.activeFilterText]}>All</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterChip, filterStatus === 'PENDING' && styles.activeChip]}
                    onPress={() => { setFilterStatus('PENDING'); fetchTodos('PENDING'); }}
                >
                    <Text style={[styles.filterText, filterStatus === 'PENDING' && styles.activeFilterText]}>Pending</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterChip, filterStatus === 'COMPLETED' && styles.activeChip]}
                    onPress={() => { setFilterStatus('COMPLETED'); fetchTodos('COMPLETED'); }}
                >
                    <Text style={[styles.filterText, filterStatus === 'COMPLETED' && styles.activeFilterText]}>Completed</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={todos}
                renderItem={renderTodoItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#6C63FF']} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No tasks found</Text>
                    </View>
                }
            />

            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('TodoDetail')}
            >
                <Text style={styles.fabIcon}>+</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#FFFFFF',
        elevation: 2,
    },
    greeting: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    logoutText: {
        color: '#FF5252',
        fontWeight: '600',
    },
    filters: {
        flexDirection: 'row',
        padding: 16,
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#E0E0E0',
        marginRight: 8,
    },
    activeChip: {
        backgroundColor: '#6C63FF',
    },
    filterText: {
        color: '#333',
        fontWeight: '500',
    },
    activeFilterText: {
        color: '#FFF',
    },
    list: {
        padding: 16,
        paddingBottom: 80,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        flex: 1,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    badgeText: {
        fontSize: 10,
        fontWeight: 'bold',
    },
    cardDescription: {
        fontSize: 14,
        color: '#666',
        marginBottom: 12,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },
    dateText: {
        fontSize: 12,
        color: '#999',
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        backgroundColor: '#6C63FF',
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    fabIcon: {
        color: '#FFF',
        fontSize: 32,
        marginTop: -4,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 40,
    },
    emptyText: {
        color: '#999',
        fontSize: 16,
    }
});

export default DashboardScreen;
