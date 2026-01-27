export type Priority = 'low' | 'medium' | 'high';

export interface TodoVals {
    id: number;
    date: string;
    title: string;
    status: boolean;
    priority: Priority;
};