export interface Product {
  id: string;
  title: string;
  price: number;
  category: 'Kayak' | 'Canoe' | 'Gear' | 'Paddle';
  image: string;
  description: string;
  seller: string;
  condition: 'New' | 'Used';
  rating: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  date: string;
  source: string;
  url?: string;
}

export interface EncyclopediaEntry {
  title: string;
  content: string; // Markdown or formatted text
  tags: string[];
}

export enum ViewState {
  HOME = 'HOME',
  ENCYCLOPEDIA = 'ENCYCLOPEDIA',
  MARKETPLACE = 'MARKETPLACE',
  NEWS = 'NEWS'
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface TripDay {
  day: number;
  title: string;
  activities: string[];
}

export interface PackingCategory {
  category: string;
  items: string[];
}

export interface TripPlan {
  id?: string; // Added for persistence
  createdAt?: string; // Added for sorting
  tripTitle: string;
  summary: string;
  itinerary: TripDay[];
  packingList: PackingCategory[];
}

export interface UserProfile {
  name: string;
  bio: string;
  location: string;
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  favorites: EncyclopediaEntry[];
  myListings: Product[];
  savedTrips: TripPlan[];
}