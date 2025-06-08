import { useState, useEffect, useCallback } from 'react';

/**
 * Persist React state to localStorage.
 *
 * @param {string} key              The localStorage key
 * @param {*} defaultValue          Fallback value when nothing stored
 * @param {Object}  [options]
 * @param {Function} [options.serialize]
 * Converts value -> string (default: JSON.stringify)
 * @param {Function} [options.deserialize]
 * Converts string -> value (default: JSON.parse)
 * @returns {[any, Function, Function]} `[state, setState, reset]`
 */
export function useLocalStorageState(key, defaultValue, options = {}) {
  const { serialize = JSON.stringify, deserialize = JSON.parse } = options;

  // Read from localStorage lazily (only on first render)
  const read = () => {
    if (typeof window === 'undefined' || !window.localStorage) {
      return defaultValue;
    }

    try {
      const stored = window.localStorage.getItem(key);

      if (stored === null) {
        return defaultValue;
      }

      return deserialize(stored);
    } catch {
      return defaultValue;
    }
  };

  const [state, setState] = useState(read);

  // Persist whenever state changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }

    try {
      window.localStorage.setItem(key, serialize(state));
    } catch {
      /* ignore write errors (e.g. quota exceeded) */
    }
  }, [key, state, serialize]);

  // Reset helper
  const reset = useCallback(() => {
    setState(defaultValue);

    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  }, [key, defaultValue]);

  return [state, setState, reset];
}
