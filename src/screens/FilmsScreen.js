import { useState } from 'react';
import ResourceList from '../components/ResourceList';
import ScreenLayout from '../components/ScreenLayout';
import useSwapiList from '../hooks/useSwapiList';
import { filterItems } from '../utils/filterItems';

export default function FilmsScreen() {
  const [query, setQuery] = useState('');
  const { items, loading, error, reload } = useSwapiList('films');
  const films = filterItems(
    [...items]
      .sort((a, b) => a.episode_id - b.episode_id)
      .map((film) => ({
        url: film.url,
        title: film.title,
        detail: `Episode ${film.episode_id} · ${film.director}`,
        meta: film.release_date,
      })),
    query
  );

  return (
    <ScreenLayout title="Films" onSearch={setQuery}>
      <ResourceList
        items={films}
        loading={loading}
        error={error}
        onRetry={reload}
        emptyLabel={query.trim() ? `No films match "${query.trim()}".` : 'No films found.'}
      />
    </ScreenLayout>
  );
}
