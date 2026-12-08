// Загрузка с отменой запроса.
import { useEffect, useState } from 'react';
export function useApi(loader) {
  const [state, setState] = useState({ data: null, isLoading: true, error: '' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, isLoading: true, error: '' });
    loader(controller.signal)
      .then(data => { if (!controller.signal.aborted) setState({ data, isLoading: false, error: '' }); })
      .catch(error => { if (!controller.signal.aborted) setState({ data: null, isLoading: false, error: error.message || 'Не удалось загрузить данные' }); });
    return () => controller.abort();
  }, [loader, attempt]);
  return { ...state, retry: () => setAttempt(value => value + 1) };
}
