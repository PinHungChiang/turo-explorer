import { router } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { RecommendationCard } from '@/components/RecommendationCard';
import { RecommendationSection } from '@/components/RecommendationSection';
import { VehicleCard } from '@/components/VehicleCard';
import { EmptyState, Icon, Screen, type IconName } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import { findVehicle, vehicles } from '@/data/vehicles';

type SearchMode = {
  label: string;
  icon: IconName;
};

const MODES: SearchMode[] = [
  { label: 'All', icon: 'car' },
  { label: 'Airports', icon: 'airplane' },
  { label: 'Monthly', icon: 'calendar-outline' },
  { label: 'Nearby', icon: 'location' },
];

/**
 * Search tab. With no filters active it shows recent searches and
 * airport recommendation rails; typing or picking a mode switches
 * to a filtered results list.
 */
export default function SearchScreen() {
  const { colors, dark } = useApp();
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('All');
  const [budget, setBudget] = useState(false);

  const filtering = query.trim().length > 0 || mode !== 'All' || budget;
  const matches = vehicles.filter(
    (vehicle) =>
      `${vehicle.name} ${vehicle.airport}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()) &&
      (mode !== 'Nearby' || vehicle.airport === 'Calgary') &&
      (mode !== 'Airports' || vehicle.airport?.includes('(')) &&
      (!budget || vehicle.price <= 90),
  );

  const resetFilters = () => {
    setQuery('');
    setMode('All');
    setBudget(false);
  };

  return (
    <Screen>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}>
        {/* Search box and mode selector */}
        <View
          style={[
            styles.top,
            {
              backgroundColor: dark ? '#111111' : colors.background,
              borderColor: colors.border,
            },
          ]}>
          <View
            style={[
              styles.search,
              {
                backgroundColor: dark ? '#1F1F1F' : colors.surface,
                borderColor: colors.border,
              },
            ]}>
            <TextInput
              accessibilityLabel="Search cars or location"
              placeholder="Search anywhere"
              placeholderTextColor={colors.muted}
              value={query}
              onChangeText={setQuery}
              style={[styles.input, { color: colors.text }]}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={query ? 'Clear search' : 'Search nearby cars'}
              onPress={() => (query ? setQuery('') : setMode('Nearby'))}
              style={[styles.searchButton, { backgroundColor: colors.primary }]}>
              <Icon
                name={query ? 'close-outline' : 'search-outline'}
                size={27}
                color="white"
              />
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.modeRow}>
            {MODES.map((item) => {
              const selected = mode === item.label;
              return (
                <Pressable
                  key={item.label}
                  accessibilityRole="button"
                  accessibilityLabel={item.label}
                  accessibilityState={{ selected }}
                  onPress={() => setMode(item.label)}
                  style={[
                    styles.mode,
                    { backgroundColor: selected ? colors.text : 'transparent' },
                  ]}>
                  <Icon
                    name={item.icon}
                    size={18}
                    color={selected ? colors.background : colors.muted}
                  />
                  <Text
                    style={[
                      styles.modeLabel,
                      {
                        fontWeight: selected ? '600' : '400',
                        color: selected ? colors.background : colors.muted,
                      },
                    ]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {filtering ? (
          <View style={styles.results}>
            <View style={styles.resultsHeader}>
              <Text style={[styles.resultsTitle, { color: colors.text }]}>
                {matches.length} {matches.length === 1 ? 'car' : 'cars'} found
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Filter cars at 90 dollars or less per day"
                onPress={() => setBudget((value) => !value)}
                style={[styles.budget, { borderColor: colors.border }]}>
                <Text style={{ color: colors.text }}>
                  {budget ? 'All prices' : 'Under $90'}
                </Text>
              </Pressable>
            </View>

            {mode === 'Monthly' ? (
              <Text style={[styles.monthlyNote, { color: colors.muted }]}>
                Choose your trip length on the booking screen. These are demo
                daily rates.
              </Text>
            ) : null}

            {matches.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onPress={() =>
                  router.push({
                    pathname: '/vehicle/[vehicleId]',
                    params: { vehicleId: vehicle.id },
                  })
                }
              />
            ))}

            {matches.length === 0 ? (
              <EmptyState
                icon="search-outline"
                title="No cars found"
                message="Try a different car name or location."
                action="Reset filters"
                onPress={resetFilters}
              />
            ) : null}
          </View>
        ) : (
          <>
            <Text style={[styles.recentTitle, { color: colors.text }]}>
              Inspired by your recent searches
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontal}>
              {['ford-mustang', 'tesla-model-3'].map((id) => (
                <RecommendationCard
                  key={id}
                  vehicle={findVehicle(id)!}
                  compact
                />
              ))}
            </ScrollView>

            <RecommendationSection
              title="Newer car rental at Montreal (YUL) airport"
              ids={['hyundai-elantra', 'toyota-highlander', 'mercedes-glc']}
            />
            <RecommendationSection
              title="Luxury car rental at Toronto (YYZ) airport"
              ids={['chevrolet-corvette', 'bmw-5-series', 'mercedes-glc']}
              hearts
            />

            <Text style={[styles.demo, { color: colors.muted }]}>
              Classroom demo · No real reservations
            </Text>
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 115,
  },
  top: {
    paddingTop: 32,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    marginHorizontal: 14,
    borderRadius: 12,
    padding: 7,
  },
  input: {
    flex: 1,
    height: 35,
    fontSize: 17,
    paddingLeft: 7,
  },
  searchButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeRow: {
    paddingHorizontal: 14,
    gap: 8,
    paddingTop: 11,
  },
  mode: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 8,
  },
  modeLabel: {
    fontSize: 17,
  },
  horizontal: {
    paddingLeft: 14,
    paddingRight: 14,
  },
  recentTitle: {
    paddingHorizontal: 14,
    fontSize: 17,
    fontWeight: '700',
    marginTop: 7,
    marginBottom: 11,
  },
  results: {
    padding: 14,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  resultsTitle: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
    letterSpacing: -0.3,
  },
  budget: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
  },
  monthlyNote: {
    marginBottom: 14,
  },
  demo: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 25,
  },
});
