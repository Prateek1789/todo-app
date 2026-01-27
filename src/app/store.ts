import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./features/todoSlice";

export const store = configureStore({
    reducer: {
        todo: todoReducer,
    },
});

store.subscribe(() => {
    const currentState = store.getState();
    const todos = currentState.todo.todos;
    localStorage.setItem('todos', JSON.stringify(todos));
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;