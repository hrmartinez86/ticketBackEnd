export interface Ticket {
    id?: number;
    title: string;
    description: string;
    status: 'open' | 'in-progress' | 'closed';
    createdAt?: Date;
    updatedAt?: Date;
}

export interface User {
    id?: number;
    username: string;
    email: string;
    password: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface Comment {
    id?: number;
    content: string;
    ticketId: number;
    userId: number;
    createdAt?: Date;
    updatedAt?: Date;
}