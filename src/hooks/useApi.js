// Загрузка с отменой запроса
import { useEffect, useState } from 'react';

export function useApi(loader) {
  // Храним данные, состояние загрузки и сообщение об ошибке
  const [state, setState] = useState({ data: null, isLoading: true, error: '' });

  // Изменение счётчика запускает повторный запрос
  const [attempt, setAttempt] = useState(0);
  useEffect(
    () => {
      // Создаём отдельный контроллер для каждого запроса
      const controller = new AbortController();
      setState({ data: null, isLoading: true, error: '' });
      // Не обновляем состояние после отмены запроса
      loader(controller.signal)
        .then(data => {
          if (!controller.signal.aborted)
            setState({ data, isLoading: false, error: '' });
        })
        .catch(error => {
          if (!controller.signal.aborted)
            setState({
              data: null,
              isLoading: false,
              error: error.message || 'Не удалось загрузить данные'
            });
        });
      // Отменяем запрос при размонтировании или смене зависимости
      return () => controller.abort();
    },
    [loader, attempt]
  );
  return {
    ...state,
    retry: () => setAttempt(value => value + 1)
  };
}
