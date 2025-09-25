// Mock react-i18next first
jest.mock('react-i18next', () => ({
  initReactI18next: {
    type: '3rdParty',
    init: jest.fn(),
  },
}));

// Mock the locales
jest.mock('@/assets/locales', () => ({
  en: {
    hello: 'Hello',
    goodbye: 'Goodbye',
  },
  es: {
    hello: 'Hola',
    goodbye: 'Adiós',
  },
}));

import i18n from '@/core/configs/i18n';

describe('i18n Configuration', () => {
  it('should initialize with English as default language', () => {
    expect(i18n.language).toBe('en');
  });

  it('should have fallback language set to English', () => {
    expect(i18n.options.fallbackLng).toEqual(['en']);
  });

  it('should have resources loaded correctly', () => {
    const resources = i18n.options.resources;
    expect(resources).toHaveProperty('en');
    expect(resources).toHaveProperty('es');
  });

  it('should translate keys correctly', () => {
    const translation = i18n.t('hello');
    expect(translation).toBe('Hello');
  });

  it('should fallback to key if translation not found', () => {
    const translation = i18n.t('nonexistent.key');
    expect(translation).toBe('nonexistent.key');
  });

  it('should change language correctly', async () => {
    await i18n.changeLanguage('es');
    expect(i18n.language).toBe('es');

    const translation = i18n.t('hello');
    expect(translation).toBe('Hola');
  });
});
