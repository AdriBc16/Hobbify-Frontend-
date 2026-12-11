import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { paths, ROUTES } from '../../constants/routes';

export default function SearchBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');

  useEffect(() => {
    setQuery(params.get('q') ?? '');
  }, [params]);

  const submit = (event) => {
    event.preventDefault();
    if (location.pathname === ROUTES.DISCOVER) {
      const next = new URLSearchParams(params);
      next.delete('page');
      if (query.trim()) next.set('q', query.trim());
      else next.delete('q');
      navigate(`${ROUTES.DISCOVER}?${next}`);
    } else navigate(paths.discover({ q: query.trim() }));
  };

  return (
    <form className="search" onSubmit={submit} role="search">
      <span aria-hidden="true">⌕</span>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Buscar planes"
        maxLength={160}
        placeholder="Buscar por nombre o etiquetas…"
      />
    </form>
  );
}
