import mmkvStorage from '@/core/services/storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface TodoState {
  todos: string[];
  addTodo: (todo: string) => void;
  removeTodo: (index: number) => void;
  updateTodo: (index: number, newTodo: string) => void;
}

export const useTodoStore = create<TodoState>()(
  persist(
    set => ({
      todos: [],
      addTodo: (todo: string) => {
        set(state => ({
          todos: [...state.todos, todo],
        }));
      },
      removeTodo: (index: number) => {
        set(state => ({
          todos: state.todos.filter((_, i) => i !== index),
        }));
      },
      updateTodo: (index: number, newTodo: string) => {
        set(state => ({
          todos: state.todos.map((todo, i) => (i === index ? newTodo : todo)),
        }));
      },
    }),
    // Persist data
    {
      name: 'todo-storage',
      storage: createJSONStorage(() => mmkvStorage),
    },
  ),
);

export default useTodoStore;
