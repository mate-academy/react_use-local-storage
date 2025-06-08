import '@testing-library/jest-dom';
import { renderHook, act } from '@testing-library/react';
import { useLocalStorageState } from './useLocalStorageState';

describe('useLocalStorageState', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('initialises with default value when nothing stored', () => {
    const { result } = renderHook(() => useLocalStorageState('foo', 'bar'));

    expect(result.current[0]).toBe('bar');
  });

  it('reads existing value from localStorage', () => {
    localStorage.setItem('foo', JSON.stringify('baz'));

    const { result } = renderHook(() => useLocalStorageState('foo', 'bar'));

    expect(result.current[0]).toBe('baz');
  });

  it('persists updates to localStorage', () => {
    const { result } = renderHook(() => useLocalStorageState('num', 0));

    act(() => {
      const [, setNum] = result.current;

      setNum(5);
    });

    expect(JSON.parse(localStorage.getItem('num'))).toBe(5);
  });

  it('supports custom serializer/deserializer', () => {
    const defaultDate = new Date('2025-01-01T00:00:00Z');
    const serialize = (d) => d.toISOString();
    const deserialize = (s) => new Date(s);

    const { result } = renderHook(() =>
      useLocalStorageState('d', defaultDate, { serialize, deserialize }));

    act(() => {
      const [, setDate] = result.current;

      setDate(new Date('2030-01-01T00:00:00Z'));
    });

    expect(localStorage.getItem('d')).toBe('2030-01-01T00:00:00.000Z');
    expect(result.current[0]).toEqual(new Date('2030-01-01T00:00:00Z'));
  });

  it('reset removes key and returns default', () => {
    const { result } = renderHook(() => useLocalStorageState('k', 'init'));

    act(() => {
      const [, , reset] = result.current;

      reset();
    });

    expect(localStorage.getItem('k')).toBeNull();
    expect(result.current[0]).toBe('init');
  });
});
