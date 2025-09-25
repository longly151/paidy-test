/**
 * @format
 */

import { act, renderHook } from '@testing-library/react-native';
import { useTodoStore } from '../../../src/containers/store/todo';

// Mock the MMKV storage
jest.mock('../../../src/core/configs/storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
}));

describe('Todo Store', () => {
  beforeEach(() => {
    // Reset the store before each test by creating a fresh store instance
    // Clear any existing todos
    const { result } = renderHook(() => useTodoStore());
    act(() => {
      // Clear all todos by removing them in reverse order
      for (let i = result.current.todos.length - 1; i >= 0; i--) {
        result.current.removeTodo(i);
      }
    });
  });

  it('initializes with empty todos array', () => {
    const { result } = renderHook(() => useTodoStore());
    expect(result.current.todos).toEqual([]);
  });

  it('adds a new todo', () => {
    const { result } = renderHook(() => useTodoStore());

    act(() => {
      result.current.addTodo('Test todo');
    });

    expect(result.current.todos).toEqual(['Test todo']);
  });

  it('adds multiple todos', () => {
    const { result } = renderHook(() => useTodoStore());

    act(() => {
      result.current.addTodo('First todo');
      result.current.addTodo('Second todo');
    });

    expect(result.current.todos).toEqual(['First todo', 'Second todo']);
  });

  it('removes a todo by index', () => {
    const { result } = renderHook(() => useTodoStore());

    act(() => {
      result.current.addTodo('First todo');
      result.current.addTodo('Second todo');
      result.current.addTodo('Third todo');
    });

    act(() => {
      result.current.removeTodo(1); // Remove 'Second todo'
    });

    expect(result.current.todos).toEqual(['First todo', 'Third todo']);
  });

  it('updates a todo by index', () => {
    const { result } = renderHook(() => useTodoStore());

    act(() => {
      result.current.addTodo('Original todo');
    });

    act(() => {
      result.current.updateTodo(0, 'Updated todo');
    });

    expect(result.current.todos).toEqual(['Updated todo']);
  });

  it('updates specific todo without affecting others', () => {
    const { result } = renderHook(() => useTodoStore());

    act(() => {
      result.current.addTodo('First todo');
      result.current.addTodo('Second todo');
      result.current.addTodo('Third todo');
    });

    act(() => {
      result.current.updateTodo(1, 'Updated second todo');
    });

    expect(result.current.todos).toEqual([
      'First todo',
      'Updated second todo',
      'Third todo',
    ]);
  });

  it('handles removing todo with invalid index gracefully', () => {
    const { result } = renderHook(() => useTodoStore());

    act(() => {
      result.current.addTodo('Test todo');
    });

    act(() => {
      result.current.removeTodo(999); // Invalid index
    });

    expect(result.current.todos).toEqual(['Test todo']);
  });

  it('handles updating todo with invalid index gracefully', () => {
    const { result } = renderHook(() => useTodoStore());

    act(() => {
      result.current.addTodo('Test todo');
    });

    act(() => {
      result.current.updateTodo(999, 'Updated todo'); // Invalid index
    });

    expect(result.current.todos).toEqual(['Test todo']);
  });
});
