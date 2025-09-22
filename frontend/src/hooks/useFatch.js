import { useState, useEffect, useCallback } from 'react';

const useFetch = (url, options = {}, autoFetch = true) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(autoFetch);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (overrideOptions = {}) => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('hms-auth-token');

      const res = await fetch(url, {
        ...options,
        ...overrideOptions,
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
          ...(options.headers || {}),
          ...(overrideOptions.headers || {}),
        },
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || 'Error fetching data');
      }

      setData(result);
      return result;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [fetchData, autoFetch]);

  return { data, loading, error, refetch: fetchData };
};

export default useFetch;
