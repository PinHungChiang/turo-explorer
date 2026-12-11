import type { ImageSourcePropType } from 'react-native';

/** Vehicle categories shown in the search filters. */
export type Category = 'All' | 'Electric' | 'SUV' | 'Sports' | 'Hybrid' | 'Sedan';

/** A single demo vehicle listing. */
export type Vehicle = {
  id: string;
  name: string;
  year: number;
  category: Exclude<Category, 'All'>;
  price: number;
  rating: string;
  trips: number;
  image: ImageSourcePropType;
  host: string;
  seats: number;
  description: string;
  features: string[];
  trim?: string;
  efficiency?: string;
  airport?: string;
};

/** A local demo booking created from the checkout screen. */
export type Booking = {
  id: string;
  vehicleId: string;
  startDate: string;
  days: number;
  total: number;
};

/** The editable demo profile shown on the More tab. */
export type Profile = {
  name: string;
  email: string;
};
