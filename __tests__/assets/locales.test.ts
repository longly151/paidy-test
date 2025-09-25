import locales from '@/assets/locales';

describe('Locales Index', () => {
  it('should export an object with language keys', () => {
    expect(locales).toBeInstanceOf(Object);
    expect(locales).toHaveProperty('en');
  });

  it('should have English translations with correct structure', () => {
    expect(locales.en).toBeDefined();
    expect(locales.en).toHaveProperty('common');
    expect(locales.en).toHaveProperty('auth');
    expect(locales.en).toHaveProperty('main');
  });
});
