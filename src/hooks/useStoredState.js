// Синхронизация с localStorage
import { useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage.js';

export function useStoredState(key, initial, normalize = value => value) {
  // Читаем и нормализуем сохранённые данные при инициализации
  const [value, setValue] = useState(() => normalize(readStorage(key, initial)));

  // Записываем изменения состояния в браузерное хранилище
  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);
  return [value, setValue];
}
