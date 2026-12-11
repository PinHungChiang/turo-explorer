import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import type { Vehicle } from '@/types';

type RecommendationCardProps = {
  vehicle: Vehicle;
  /** Horizontal "recent search" layout instead of the vertical card. */
  compact?: boolean;
  /** Shows the favorite heart overlay on the vertical card. */
  showHeart?: boolean;
};

/**
 * Small vehicle card used in the horizontal recommendation rails
 * on the Search tab. Tapping it opens the vehicle details stack screen.
 */
export function RecommendationCard({
  vehicle,
  compact = false,
  showHeart = false,
}: RecommendationCardProps) {
  const { colors, favorites, toggleFavorite } = useApp();
  const saved = favorites.includes(vehicle.id);

  const openDetails = () =>
    router.push({
      pathname: '/vehicle/[vehicleId]',
      params: { vehicleId: vehicle.id },
    });

  const ratingRow = (fontSize: number) => (
    <View style={styles.rating}>
      <Text style={{ color: colors.text, fontSize }}>
        {vehicle.year} · {vehicle.rating}
      </Text>
      <Icon name="star" size={14} color="#A89AFF" />
      <Text style={{ color: colors.muted }}>({vehicle.trips})</Text>
    </View>
  );

  if (compact) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${vehicle.name}`}
        onPress={openDetails}
        style={[styles.recent, { backgroundColor: colors.surface }]}>
        <Image source={vehicle.image} style={styles.recentPhoto} />
        <View style={styles.recentBody}>
          <Text
            numberOfLines={1}
            style={[styles.recentName, { color: colors.text }]}>
            {vehicle.name}
          </Text>
          {ratingRow(16)}
        </View>
      </Pressable>
    );
  }

  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${vehicle.name}`}
        onPress={openDetails}>
        <Image source={vehicle.image} style={styles.photo} />
        <Text numberOfLines={2} style={[styles.name, { color: colors.text }]}>
          {vehicle.name}
        </Text>
        {ratingRow(15)}
        <Text style={[styles.price, { color: colors.text }]}>
          CA${vehicle.price}/day
        </Text>
        <Text style={[styles.total, { color: colors.muted }]}>
          CA${vehicle.price * 3} total
        </Text>
      </Pressable>

      {showHeart ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${saved ? 'Remove' : 'Add'} ${vehicle.name} ${
            saved ? 'from' : 'to'
          } favorites`}
          onPress={() => toggleFavorite(vehicle.id)}
          style={styles.heart}>
          <Icon
            name={saved ? 'heart' : 'heart-outline'}
            size={24}
            color={saved ? '#FF4B4B' : '#EEEEEE'}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 140,
    marginRight: 11,
  },
  photo: {
    width: 140,
    height: 94,
    borderRadius: 12,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    marginTop: 10,
    lineHeight: 21,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 3,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 6,
  },
  total: {
    fontSize: 14,
  },
  heart: {
    position: 'absolute',
    top: 9,
    right: 9,
  },
  recent: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 298,
    padding: 10,
    borderRadius: 12,
    marginRight: 12,
    gap: 10,
  },
  recentPhoto: {
    width: 107,
    height: 72,
    borderRadius: 8,
  },
  recentBody: {
    flex: 1,
  },
  recentName: {
    fontSize: 18,
    fontWeight: '700',
  },
});
