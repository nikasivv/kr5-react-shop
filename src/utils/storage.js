// Ошибки хранилища не прерывают работу приложения
export function readStorage(key, fallback) {
  try {
    // Если данных нет, используем значение по умолчанию
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    // Пустой черновик удаляем, остальные данные сохраняем в JSON
    if (value === null)
      localStorage.removeItem(key);
    else
      localStorage.setItem(key, JSON.stringify(value));
  } catch { /* Хранилище недоступно */ }
}
