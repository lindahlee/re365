
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  location: string;
  interests: string[];
  usageIntent: 'buy' | 'sell' | 'both';
  joinedAt: Date;
  sustainabilityScore: number;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  isFree: boolean;
  isRental: boolean;
  isDonation: boolean;
  category: 'equipment' | 'apparel' | 'electronics' | 'home' | 'misc';
  imageUrl: string;
  sellerId: string;
  sellerName: string;
  sellerAvatar?: string;
  createdAt: Date;
  availability?: {
    startDate: Date;
    endDate: Date;
  };
  status: 'available' | 'rented' | 'sold' | 'reserved';
  sustainabilityImpact: {
    co2Saved: number;
    materialsReused: string[];
  };
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  category?: string;
  createdAt: Date;
  responses: number;
  canCreateListing: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: Date;
  isFromBot?: boolean;
}

export interface SustainabilityStats {
  co2Saved: number;
  itemsTraded: number;
  donationsReceived: number;
  partnersSupported: string[];
}
