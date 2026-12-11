export function Loading({ text = 'Loading GitHub data…' }) {
  return <div className="status"><span className="spinner" />{text}</div>;
}
export function ErrorMessage({ message }) {
  return <div className="error" role="alert"><strong>Could not load data</strong><p>{message}</p><small>GitHub's public API may be temporarily unavailable. Refresh and try again.</small></div>;
}
