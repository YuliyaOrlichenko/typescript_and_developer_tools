import { errors } from '../utils/dictionarty';

export function validateCityName(cityName: string): {
  isValid: boolean;
  message: string;
} {
  // Проверка обязательности
  if (!cityName || typeof cityName !== 'string') {
    return {
      isValid: false,
      message: errors.city.required,
    };
  }

  const trimmedCity = cityName.trim();

  // Проверка пустой строки после обрезки
  if (trimmedCity.length === 0) {
    return {
      isValid: false,
      message: errors.city.empty,
    };
  }

  // Проверка escape-символов
  const escapeCharsPattern = /[<>&"]/;
  if (escapeCharsPattern.test(trimmedCity)) {
    return {
      isValid: false,
      message: errors.city.escape,
    };
  }

  // Проверка допустимых символов
  const validCharsPattern = /^[a-zA-Z\s\-!À-ž]+$/;
  if (!validCharsPattern.test(trimmedCity)) {
    return {
      isValid: false,
      message: errors.city.invalid,
    };
  }

  return {
    isValid: true,
    message: errors.city.valid,
  };
}

