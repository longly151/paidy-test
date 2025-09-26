/**
 * @format
 */

import { MMKV } from 'react-native-mmkv';
import mmkvStorage from '../../../src/core/services/storage';

// Get the mocked MMKV instance from the global setup
const MockedMMKV = MMKV as jest.MockedClass<typeof MMKV>;

describe('MMKV Storage', () => {
  let mockInstance: any;

  beforeAll(() => {
    // Get the mock instance that's created by the global setup
    mockInstance = MockedMMKV.mock.results[0]?.value || new MockedMMKV();
  });

  beforeEach(() => {
    jest.clearAllMocks();
    // Reset the mock functions for each test
    if (mockInstance) {
      mockInstance.getString.mockClear();
      mockInstance.set.mockClear();
      mockInstance.delete.mockClear();
    }
  });

  describe('getItem', () => {
    it('returns value when key exists', () => {
      const testValue = 'test-value';
      mockInstance.getString.mockReturnValue(testValue);

      const result = mmkvStorage.getItem('test-key');

      expect(mockInstance.getString).toHaveBeenCalledWith('test-key');
      expect(result).toBe(testValue);
    });
  });

  describe('setItem', () => {
    it('calls set with correct parameters', () => {
      mmkvStorage.setItem('test-key', 'test-value');

      expect(mockInstance.set).toHaveBeenCalledWith('test-key', 'test-value');
    });

    it('can set empty string', () => {
      mmkvStorage.setItem('empty-key', '');

      expect(mockInstance.set).toHaveBeenCalledWith('empty-key', '');
    });

    it('can set JSON string', () => {
      const jsonValue = JSON.stringify({ foo: 'bar' });
      mmkvStorage.setItem('json-key', jsonValue);

      expect(mockInstance.set).toHaveBeenCalledWith('json-key', jsonValue);
    });
  });

  describe('removeItem', () => {
    it('calls delete with correct key', () => {
      mmkvStorage.removeItem('test-key');

      expect(mockInstance.delete).toHaveBeenCalledWith('test-key');
    });
  });
});
