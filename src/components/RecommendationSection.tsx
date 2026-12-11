import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useApp } from '@/context/AppContext';
import { findVehicle } from '@/data/vehicles';
import { RecommendationCard } from './RecommendationCard';

type RecommendationSectionProps = {
  title: string;
  /** Vehicle ids to show, in order. Unknown ids are skipped. */
  ids: string[];
  /** Shows favorite hearts on the cards in this section. */
  hearts?: boolean;
};

/** Titled horizontal rail of recommendation cards on the Search tab. */
export function RecommendationSection({
  title,
  ids,
  hearts = false,
}: RecommendationSectionProps) {
  const { colors } = useApp();

  return (
    <View style={styles.section}>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>
        Average daily prices for a 3-day trip
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.rail}>
        {ids.map((id) => {
          const vehicle = findVehicle(id);
          return vehicle ? (
            <RecommendationCard key={id} vehicle={vehicle} showHeart={hearts} />
          ) : null;
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 27,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
    letterSpacing: -0.3,
    paddingHorizontal: 14,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
    marginBottom: 10,
    paddingHorizontal: 14,
  },
  rail: {
    paddingLeft: 14,
    paddingRight: 14,
  },
});
