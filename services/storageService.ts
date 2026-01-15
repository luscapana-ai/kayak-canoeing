import { UserProfile, EncyclopediaEntry, Product, TripPlan } from '../types';

const STORAGE_KEY = 'paddlelife_user_profile';

const getProfile = (): UserProfile => {
  const stored = localStorage.getItem(STORAGE_KEY);
  const defaultProfile: UserProfile = {
    name: 'Paddle Enthusiast',
    bio: 'I love spending time on the water exploring nature.',
    location: 'River City, USA',
    skillLevel: 'Intermediate',
    favorites: [],
    myListings: [],
    savedTrips: []
  };

  if (!stored) {
    return defaultProfile;
  }
  
  const parsed = JSON.parse(stored);
  return { ...defaultProfile, ...parsed };
};

const saveProfile = (profile: UserProfile) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
};

export const storageService = {
  getProfile,
  
  updatePersonalDetails: (details: Partial<UserProfile>) => {
    const profile = getProfile();
    const updated = { ...profile, ...details };
    saveProfile(updated);
    return updated;
  },

  toggleFavorite: (entry: EncyclopediaEntry) => {
    const profile = getProfile();
    const exists = profile.favorites.find(f => f.title === entry.title);
    
    if (exists) {
      profile.favorites = profile.favorites.filter(f => f.title !== entry.title);
    } else {
      profile.favorites.push(entry);
    }
    saveProfile(profile);
    return !exists; // Returns true if added, false if removed
  },

  isFavorite: (title: string) => {
    const profile = getProfile();
    return profile.favorites.some(f => f.title === title);
  },

  addListing: (product: Product) => {
    const profile = getProfile();
    profile.myListings.unshift(product);
    saveProfile(profile);
  },

  removeListing: (productId: string) => {
    const profile = getProfile();
    profile.myListings = profile.myListings.filter(p => p.id !== productId);
    saveProfile(profile);
  },

  saveTrip: (trip: TripPlan) => {
    const profile = getProfile();
    // Add ID and date if missing
    const newTrip = {
      ...trip,
      id: trip.id || Date.now().toString(),
      createdAt: trip.createdAt || new Date().toISOString()
    };
    profile.savedTrips.unshift(newTrip);
    saveProfile(profile);
    return newTrip;
  },

  removeTrip: (tripId: string) => {
    const profile = getProfile();
    profile.savedTrips = profile.savedTrips.filter(t => t.id !== tripId);
    saveProfile(profile);
  }
};