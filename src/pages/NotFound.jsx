import { useRouteError, isRouteErrorResponse, Link } from 'react-router-dom';

export default function NotFound() {
  const err = useRouteError();

  let title = 'Page not found';
  let details = '';

  if (isRouteErrorResponse(err)) {
    title = `${err.status} ${err.statusText}`;
    details = err.data?.message || '';
  } else if (err instanceof Error) {
    title = 'Something crashed in a route';
    details = err.message;
  } else if (err) {
    title = 'Unknown route error';
    details = JSON.stringify(err);
  }

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <h1 style={{ margin: 0 }}>{title}</h1>
      {details ? <pre style={{ whiteSpace: 'pre-wrap' }}>{details}</pre> : null}
      <Link to="/products">Go to Products</Link>
    </div>
  );
}