import { validateDate } from './validateDate';

describe('Функция validateDate', () => {
    // Тест 1. Проверка пустого ввода
    it('возвращает ошибку при пустом вводе', () => {
        const result = validateDate('');
        expect(result.isValid).toBe(false);
        expect(result.message).toBe('Date is required.');
    });

    // Тест 2. Проверка недопустимых символов
    it('возвращает ошибку при наличии недопустимых символов', () => {
        const result = validateDate('<Date|>');
        expect(result.isValid).toBe(false);
        expect(result.message).toBe('Date contains invalid characters.');
    });

    // Тест 3. Проверка формата даты
    it('проверка формата даты', () => {
        const result = validateDate('12-31-2024');
        expect(result.isValid).toBe(false);
        expect(result.message).toBe('Date must be in the format DD.MM.YYYY.');
    });

    // Тест 4. Некорректная календарная дата
    it('отклоняет некорректную календарную дату (апрель не имеет 31 дня)', () => {
        const result = validateDate('31.04.2024');
        expect(result.isValid).toBe(false);
        expect(result.message).toBe('Date is invalid.');
    });

    // Тест 5. Дата из прошлого
    it('отклоняет дату из прошлого', () => {
        // Устанавливаем фиксированную текущую дату для теста
        jest.useFakeTimers().setSystemTime(new Date('2024-03-15'));

        const result = validateDate('14.03.2024');
        expect(result.isValid).toBe(false);
        expect(result.message).toBe('Date cannot be in the past.');

        // Восстанавливаем реальное время
        jest.useRealTimers();
    });
});