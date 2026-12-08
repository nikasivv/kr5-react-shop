// Синхронизация с localStorage.
import { useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage.js';
export function useStoredState(key, initial, normalize = value => value) {
  const [value, setValue] = useState(() => normalize(readStorage(key, initial)));
  useEffect(() => { writeStorage(key, value); }, [key, value]);
  return [value, setValue];
}
