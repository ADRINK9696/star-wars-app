import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import ResourceList from '../components/ResourceList';
import ScreenLayout from '../components/ScreenLayout';
import useSwapiList from '../hooks/useSwapiList';
import { filterItems } from '../utils/filterItems';

function formatPopulation(population) {
  const value = Number(population);
  if (!population || population === 'unknown' || Number.isNaN(value)) {
    return 'Population unknown';
  }
  return `Population ${value.toLocaleString('en-US')}`;
}

export default function PlanetsScreen() {
  const navigation = useNavigation();
  const [query, setQuery] = useState('');
  const { items, loading, error, reload } = useSwapiList('planets');
  const planets = filterItems(
    items.map((planet) => ({
      url: planet.url,
      title: planet.name,
      detail: `${planet.climate} · ${planet.terrain}`,
      meta: formatPopulation(planet.population),
      planet,
    })),
    query
  );

  return (
    <ScreenLayout title="Planets" onSearch={setQuery}>
      <ResourceList
        items={planets}
        loading={loading}
        error={error}
        onRetry={reload}
        emptyLabel={query.trim() ? `No planets match "${query.trim()}".` : 'No planets found.'}
        actionLabel="Details"
        hint="Swipe a planet to the left to open its details."
        onItemSwipe={(item) => navigation.navigate('PlanetDetail', { planet: item.planet })}
      />
    </ScreenLayout>
  );
}
