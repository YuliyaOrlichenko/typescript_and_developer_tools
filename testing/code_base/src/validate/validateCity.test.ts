import { validateCityName } from './validateCity';

describe('Функция validateCityName', () => {
  // Тест 1: Пустой ввод
  it('возвращает ошибку при пустом вводе', () => {
    const result = validateCityName('');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('City name is required.');
  });

  // Тест 2: Ввод только из пробелов
  it('возвращает ошибку при вводе только пробелов', () => {
    const result = validateCityName('   ');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('City name cannot be an empty.');
  });

  // Тест 3: Наличие escape-символов (<, >, &, ")
  it('возвращает ошибку при наличии escape-символов', () => {
    const result = validateCityName('<Moscow>');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('City name contains characters that need to be escaped.');
  });

  // Тест 4: Корректное название с дефисами и восклицательными знаками
  it('принимает название с дефисами и восклицательными знаками', () => {
    const result = validateCityName('Saint-Louis-du-Ha! Ha!');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe('City name is valid.');
  });

  // Тест 5: Название со спецсимволами (например, Ağrı)
  it('принимает название со спецсимволами (например, Ağrı)', () => {
    const result = validateCityName('Ağrı');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe('City name is valid.');
  });

  // Тест 6: Название из одной буквы
  it('принимает название из одной буквы', () => {
    const result = validateCityName('A');
    expect(result.isValid).toBe(true);
    expect(result.message).toBe('City name is valid.');
  });

  // Тест 7: Неверный формат (недопустимые символы)
  it('возвращает ошибку при неверном формате города', () => {
    const result = validateCityName('Москва@2023');
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('City name contains invalid characters.');
  });
});


