import { createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import type { Priority, TodoVals } from "../../types/types";

const STORAGE_KEY = 'todos';

const loadSoreTodos = (): TodoVals[] => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) {
            return [];
        };
        return JSON.parse(data);
    }
    catch (err) {
        return [];
    }
};

interface TodoState {
    todos: TodoVals[],
};

const initialState: TodoState = {
    todos: loadSoreTodos(),
};

const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        create: {
            prepare: (title: string, priority: Priority) => {
                return {
                    payload: {
                        id: Date.now(),
                        title,
                        status: false,
                        priority,
                        date: new Date().toLocaleDateString()
                    } as TodoVals
                }
            },
            reducer: (state, action: PayloadAction<TodoVals>) => {
                state.todos = [action.payload, ...state.todos];
            }
        },
        update: (state, action: PayloadAction<{ id: number, newTitle: string }>) => {
            const todo = state.todos.find(todo => todo.id === action.payload.id);
            if (todo) {
                todo.title = action.payload.newTitle;
            }
        },
        toggle: (state, action: PayloadAction<{ id: number }>) => {
            const todo = state.todos.find(todo => todo.id === action.payload.id);
            if (todo) {
                todo.status = !todo.status;
            }
        },
        deleet: (state, action: PayloadAction<{ id: number }>) => {
            state.todos = state.todos.filter(todo => todo.id !== action.payload.id);
        }, 
    }
});

export const { create, update, toggle, deleet } = todoSlice.actions;

export const selectTotalTodos = (state: RootState) => state.todo.todos.length;

export const selectCompletedTodos = (state: RootState) => {
    return state.todo.todos.filter((todo: TodoVals) => todo.status === true).length;
};

const selectTodos = (state: RootState) => state.todo.todos;

export const selectSortedTodos = createSelector(
    [selectTodos],
    (todos) => {
        return [...todos].sort((a, b) => {
            if (a.status !== b.status) {
                return a.status ? 1 : -1;
            };
            const priorityWeight = { low: 1, medium: 2, high: 3 };
            const pDiff = priorityWeight[b.priority] - priorityWeight[a.priority];
            if (pDiff) return pDiff;

            return b.id - a.id; 
        })
    },
);

export default todoSlice.reducer;
