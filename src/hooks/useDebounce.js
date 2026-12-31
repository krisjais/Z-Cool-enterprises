'use client';

import { useState, useEffect } from 'react';

/**
 * Delays updating a value until `delay` ms have elapsed since the last change.
 * Default delay: 300ms (ideal for search/filter inputs).
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
