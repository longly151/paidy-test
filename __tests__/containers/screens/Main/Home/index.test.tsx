/**
 * @format
 */

import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import Home from '@/containers/screens/Main/Home';

// Mock the stores with comprehensive functionality
const mockAddTodo = jest.fn();
const mockRemoveTodo = jest.fn();
const mockUpdateTodo = jest.fn();
const mockLogout = jest.fn();

jest.mock('@/containers/store', () => ({
  useTodoStore: () => ({
    todos: mockTodos,
    addTodo: mockAddTodo,
    removeTodo: mockRemoveTodo,
    updateTodo: mockUpdateTodo,
  }),
  useAuthStore: () => ({
    logout: mockLogout,
  }),
}));

// Mock react-i18next
jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

// Mock react-navigation theme
jest.mock('@react-navigation/native', () => ({
  useTheme: () => ({
    colors: {
      primary: '#007AFF',
      grey3: '#C7C7CC',
    },
  }),
}));

// Mock todos data
let mockTodos: string[] = [];

describe('Home Screen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockTodos.length = 0; // Clear todos array
  });

  describe('Component rendering', () => {
    it('shows empty state when no todos', () => {
      mockTodos.length = 0;
      const { getByText } = render(<Home />);
      expect(getByText('main.noTodo')).toBeTruthy();
    });

    it('renders logout button', () => {
      const { getByText } = render(<Home />);
      expect(getByText('auth.logout')).toBeTruthy();
    });

    it('renders add button when in add mode', () => {
      const { getByText } = render(<Home />);
      expect(getByText('common.add')).toBeTruthy();
    });

    it('renders screen without crashing', () => {
      const { toJSON } = render(<Home />);
      expect(toJSON()).toBeTruthy();
    });

    it('renders todo title', () => {
      const { getByText } = render(<Home />);
      expect(getByText('main.todo:')).toBeTruthy();
    });

    it('renders input placeholder', () => {
      const { getByPlaceholderText } = render(<Home />);
      const input = getByPlaceholderText('main.enterHere');
      expect(input).toBeTruthy();
    });
  });

  describe('Todo management', () => {
    it('handles adding a new todo', () => {
      const { getByPlaceholderText, getByText } = render(<Home />);
      const input = getByPlaceholderText('main.enterHere');
      const addButton = getByText('common.add');

      act(() => {
        fireEvent.changeText(input, 'New todo item');
      });

      act(() => {
        fireEvent.press(addButton);
      });

      expect(mockAddTodo).toHaveBeenCalledWith('New todo item');
    });

    it('trims whitespace from new todo', () => {
      const { getByPlaceholderText, getByText } = render(<Home />);
      const input = getByPlaceholderText('main.enterHere');
      const addButton = getByText('common.add');

      act(() => {
        fireEvent.changeText(input, '  Spaced todo  ');
      });

      act(() => {
        fireEvent.press(addButton);
      });

      expect(mockAddTodo).toHaveBeenCalledWith('Spaced todo');
    });

    it('does not add empty todo', () => {
      const { getByPlaceholderText, getByText } = render(<Home />);
      const input = getByPlaceholderText('main.enterHere');
      const addButton = getByText('common.add');

      act(() => {
        fireEvent.changeText(input, '   ');
      });

      act(() => {
        fireEvent.press(addButton);
      });

      expect(mockAddTodo).not.toHaveBeenCalled();
    });

    it('adds todo on submit editing', () => {
      const { getByPlaceholderText } = render(<Home />);
      const input = getByPlaceholderText('main.enterHere');

      act(() => {
        fireEvent.changeText(input, 'Submit todo');
      });

      act(() => {
        fireEvent(input, 'submitEditing');
      });

      expect(mockAddTodo).toHaveBeenCalledWith('Submit todo');
    });

    it('displays todos when available', () => {
      mockTodos.push('Todo 1', 'Todo 2');

      const { getByText } = render(<Home />);

      expect(getByText('Todo 1')).toBeTruthy();
      expect(getByText('Todo 2')).toBeTruthy();
    });

    it('handles todo deletion', () => {
      mockTodos.push('Todo to delete');

      const { getAllByText } = render(<Home />);
      const removeButtons = getAllByText('common.remove');

      act(() => {
        fireEvent.press(removeButtons[0]);
      });

      expect(mockRemoveTodo).toHaveBeenCalledWith(0);
    });
  });

  describe('Todo editing', () => {
    beforeEach(() => {
      mockTodos.push('Editable todo', 'Another todo');
    });

    it('enters edit mode when todo is pressed', () => {
      const { getByText, getByDisplayValue } = render(<Home />);
      const todoItem = getByText('Editable todo');

      act(() => {
        fireEvent.press(todoItem);
      });

      expect(getByDisplayValue('Editable todo')).toBeTruthy();
      expect(getByText('common.update')).toBeTruthy();
    });

    it('exits edit mode when same todo is pressed again', () => {
      const { getByText, queryByDisplayValue } = render(<Home />);
      const todoItem = getByText('Editable todo');

      // Enter edit mode
      act(() => {
        fireEvent.press(todoItem);
      });

      // Exit edit mode
      act(() => {
        fireEvent.press(todoItem);
      });

      expect(queryByDisplayValue('Editable todo')).toBeNull();
      expect(getByText('common.add')).toBeTruthy();
    });

    it('switches edit mode when different todo is pressed', () => {
      const { getByText, getByDisplayValue } = render(<Home />);
      const todoItem1 = getByText('Editable todo');
      const todoItem2 = getByText('Another todo');

      // Enter edit mode for first todo
      act(() => {
        fireEvent.press(todoItem1);
      });

      // Switch to second todo
      act(() => {
        fireEvent.press(todoItem2);
      });

      expect(getByDisplayValue('Another todo')).toBeTruthy();
    });

    it('updates todo when in edit mode', () => {
      const { getByText, getByPlaceholderText } = render(<Home />);
      const todoItem = getByText('Editable todo');

      // Enter edit mode
      act(() => {
        fireEvent.press(todoItem);
      });

      const input = getByPlaceholderText('main.enterHere');
      const updateButton = getByText('common.update');

      act(() => {
        fireEvent.changeText(input, 'Updated todo');
      });

      act(() => {
        fireEvent.press(updateButton);
      });

      expect(mockUpdateTodo).toHaveBeenCalledWith(0, 'Updated todo');
    });

    it('updates todo on submit editing in edit mode', () => {
      const { getByText, getByPlaceholderText } = render(<Home />);
      const todoItem = getByText('Editable todo');

      // Enter edit mode
      act(() => {
        fireEvent.press(todoItem);
      });

      const input = getByPlaceholderText('main.enterHere');

      act(() => {
        fireEvent.changeText(input, 'Updated via submit');
      });

      act(() => {
        fireEvent(input, 'submitEditing');
      });

      expect(mockUpdateTodo).toHaveBeenCalledWith(0, 'Updated via submit');
    });

    it('clears edit mode after updating', () => {
      const { getByText, getByPlaceholderText, queryByDisplayValue } = render(
        <Home />,
      );
      const todoItem = getByText('Editable todo');

      // Enter edit mode
      act(() => {
        fireEvent.press(todoItem);
      });

      const input = getByPlaceholderText('main.enterHere');
      const updateButton = getByText('common.update');

      act(() => {
        fireEvent.changeText(input, 'Updated todo');
      });

      act(() => {
        fireEvent.press(updateButton);
      });

      expect(queryByDisplayValue('Updated todo')).toBeNull();
      expect(getByText('common.add')).toBeTruthy();
    });

    it('adjusts edit index when item before is deleted', () => {
      const { getByText, getAllByText } = render(<Home />);

      // Enter edit mode for second item (index 1)
      const secondTodo = getByText('Another todo');
      act(() => {
        fireEvent.press(secondTodo);
      });

      // Delete first item (index 0)
      const removeButtons = getAllByText('common.remove');
      act(() => {
        fireEvent.press(removeButtons[0]);
      });

      expect(mockRemoveTodo).toHaveBeenCalledWith(0);
      // The component should adjust the selected index internally
    });

    it('clears edit mode when currently edited item is deleted', () => {
      const { getByText, getAllByText } = render(<Home />);

      // Enter edit mode for first item
      const firstTodo = getByText('Editable todo');
      act(() => {
        fireEvent.press(firstTodo);
      });

      // Find and press the remove button for the first item
      const removeButtons = getAllByText('common.remove');
      act(() => {
        fireEvent.press(removeButtons[0]);
      });

      expect(mockRemoveTodo).toHaveBeenCalledWith(0);
      expect(getByText('common.add')).toBeTruthy(); // Should be back to add mode
    });
  });

  describe('User interactions', () => {
    it('handles logout button press', () => {
      const { getByText } = render(<Home />);
      const logoutButton = getByText('auth.logout');

      act(() => {
        fireEvent.press(logoutButton);
      });

      expect(mockLogout).toHaveBeenCalled();
    });

    it('shows add button by default', () => {
      const { getByText } = render(<Home />);
      expect(getByText('common.add')).toBeTruthy();
    });

    it('shows update button when in edit mode', () => {
      mockTodos.push('Test todo');
      const { getByText } = render(<Home />);
      const todoItem = getByText('Test todo');

      act(() => {
        fireEvent.press(todoItem);
      });

      expect(getByText('common.update')).toBeTruthy();
    });
  });

  describe('Component behavior', () => {
    it('renders todos correctly', () => {
      mockTodos.push('Test todo 1', 'Test todo 2');
      const { getByText } = render(<Home />);

      expect(getByText('Test todo 1')).toBeTruthy();
      expect(getByText('Test todo 2')).toBeTruthy();
    });

    it('handles input changes', () => {
      const { getByPlaceholderText } = render(<Home />);
      const input = getByPlaceholderText('main.enterHere');

      act(() => {
        fireEvent.changeText(input, 'New input text');
      });

      // Component should handle text input without crashing
      expect(input.props.value).toBe('New input text');
    });
  });
});
