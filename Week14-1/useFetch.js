import { useEffect, useState } from 'react';

export default function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) { setLoading(false); return; }
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    async function load() {
      try {
        const response = await fetch(url, {
          ...options,
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json', ...options.headers },
        });
        if (!response.ok) {
          let detail = '';
          try { const body = await response.json(); detail = body.message || ''; } catch {}
          throw new Error(`HTTP ${response.status}: ${detail || response.statusText}`);
        }
        const contentType = response.headers.get('content-type') || '';
        if (response.status !== 204 && !contentType.includes('application/json')) {
          throw new Error(`Expected JSON but received ${contentType || 'unknown content type'}`);
        }
        const result = response.status === 204 ? null : await response.json();
        if (!controller.signal.aborted) { setData(result); setLoading(false); }
      } catch (err) {
        if (err.name !== 'AbortError' && !controller.signal.aborted) {
          setError(err.message); setLoading(false);
        }
      }
    }
    load();
    return () => controller.abort();
  // options should be memoized by callers if they change.
  }, [url]);

  return { data, loading, error };
}
