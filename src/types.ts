export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  image: string;
  category: 'natural' | 'cultural' | 'adventure' | 'luxury';
  rating: number;
  priceRange: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Itinerary {
  title: string;
  destinations: {
    day: number;
    activity: string;
    location: string;
  }[];
  tips: string[];
}
