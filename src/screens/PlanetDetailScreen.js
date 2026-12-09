import { ScrollView, StyleSheet, Text, View } from 'react-native';

function displayValue(value, suffix) {
  if (value === undefined || value === null || value === '' || value === 'unknown') {
    return 'Unknown';
  }

  const numeric = Number(value);
  const shown = Number.isNaN(numeric) ? value : numeric.toLocaleString('en-US');
  return suffix ? `${shown} ${suffix}` : shown;
}

function factRows(planet) {
  return [
    { label: 'Climate', value: displayValue(planet.climate) },
    { label: 'Terrain', value: displayValue(planet.terrain) },
    { label: 'Population', value: displayValue(planet.population) },
    { label: 'Diameter', value: displayValue(planet.diameter, 'km') },
    { label: 'Gravity', value: displayValue(planet.gravity) },
    { label: 'Surface water', value: displayValue(planet.surface_water, '%') },
    { label: 'Rotation period', value: displayValue(planet.rotation_period, 'hours') },
    { label: 'Orbital period', value: displayValue(planet.orbital_period, 'days') },
    { label: 'Known residents', value: String(planet.residents?.length ?? 0) },
    { label: 'Film appearances', value: String(planet.films?.length ?? 0) },
  ];
}

export default function PlanetDetailScreen({ route }) {
  const planet = route.params?.planet;

  if (!planet) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>This planet could not be opened.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>PLANET</Text>
      <Text style={styles.name}>{planet.name}</Text>
      <Text style={styles.summary}>
        {displayValue(planet.climate)} · {displayValue(planet.terrain)}
      </Text>

      <View style={styles.card}>
        {factRows(planet).map((fact) => (
          <View key={fact.label} style={styles.row}>
            <Text style={styles.label}>{fact.label}</Text>
            <Text style={styles.value}>{fact.value}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0B0E14',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0B0E14',
    paddingHorizontal: 32,
  },
  emptyText: {
    color: '#F5F7FA',
    fontSize: 16,
    textAlign: 'center',
  },
  kicker: {
    color: '#FFE81F',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 3,
  },
  name: {
    marginTop: 8,
    color: '#F5F7FA',
    fontSize: 34,
    fontWeight: '700',
  },
  summary: {
    marginTop: 8,
    color: '#B8C0CC',
    fontSize: 16,
    lineHeight: 22,
  },
  card: {
    marginTop: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2A3340',
    backgroundColor: '#12171F',
    overflow: 'hidden',
  },
  row: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#2A3340',
  },
  label: {
    color: '#8B95A7',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  value: {
    marginTop: 4,
    color: '#F5F7FA',
    fontSize: 18,
    lineHeight: 24,
  },
});
