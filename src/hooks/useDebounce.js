import { useState, useCallback, useMemo } from 'react';

export default function useDebounce(fn, delay = 300) {
  const [timer, setTimer] = useState(null);

  const debounced = useCallback(
    (...args) => {
      if (timer) clearTimeout(timer);
      const t = setTimeout(() => fn(...args), delay);
      setTimer(t);
    },
    [fn, delay, timer]
  );

  return debounced;
}
