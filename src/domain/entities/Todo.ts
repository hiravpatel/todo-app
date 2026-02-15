export interface Todo {
    id: string;
    title: string;
    description: string;
    status: 'PENDING' | 'COMPLETED';
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
    dueDate?: string;
}
