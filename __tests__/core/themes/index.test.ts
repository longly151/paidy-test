import { themes } from '../../../src/core/themes';

describe('Theme Configuration', () => {
  it('should export themes object', () => {
    expect(themes).toBeDefined();
    expect(typeof themes).toBe('object');
  });
});
