import { useEffect, useState } from 'react';

// Reusable fetch hook: handles loading, errors, data and request cleanup.
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    let ignore = false;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed (${response.status}). Please try again.`);
        const result = response.status === 204 ? null : await response.json();
        if (!ignore) setData(result);
      } catch (err) {
        if (err.name !== 'AbortError' && !ignore) setError(err.message || 'Something went wrong.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
}
