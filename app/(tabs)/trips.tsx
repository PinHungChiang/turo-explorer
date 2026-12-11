import { router } from 'expo-router';
import { FlatList, StyleSheet } from 'react-native';

import { BookingCard } from '@/components/BookingCard';
import { EmptyState, Heading, Screen } from '@/components/ui';
import { useApp } from '@/context/AppContext';

/** Trips tab: local demo bookings created from checkout. */
export default function TripsScreen() {
  const { bookings } = useApp();

  return (
    <Screen>
      <Heading subtitle="Your next adventure is waiting.">Trips</Heading>
      {bookings.length ? (
        <FlatList
          data={bookings}
          keyExtractor={(booking) => booking.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <BookingCard
              booking={item}
              onView={(vehicleId) =>
                router.push({
                  pathname: '/vehicle/[vehicleId]',
                  params: { vehicleId },
                })
              }
            />
          )}
        />
      ) : (
        <EmptyState
          icon="car-sport-outline"
          title="Where will you go next?"
          message="Find a car you love and book a demo trip. It will appear here."
          action="Find a car"
          onPress={() => router.navigate('/')}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 115,
  },
});
