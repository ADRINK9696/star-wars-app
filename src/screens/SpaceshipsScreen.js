import { useState } from 'react';
import ResourceList from '../components/ResourceList';
import ScreenLayout from '../components/ScreenLayout';
import useSwapiList from '../hooks/useSwapiList';
import { filterItems } from '../utils/filterItems';

export default function SpaceshipsScreen() {
  const [query, setQuery] = useState('');
  const { items, loading, error, reload } = useSwapiList('starships');
  const spaceships = filterItems(
    items.map((ship) => ({
      url: ship.url,
      title: ship.name,
      detail: ship.model,
      meta: ship.starship_class,
    })),
    query
  );

  return (
    <ScreenLayout title="Spaceships" onSearch={setQuery}>
      <ResourceList
        items={spaceships}
        loading={loading}
        error={error}
        onRetry={reload}
        emptyLabel={query.trim() ? `No spaceships match "${query.trim()}".` : 'No spaceships found.'}
      />
    </ScreenLayout>
  );
}
