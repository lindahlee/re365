
import { Listing, Post, User, SustainabilityStats } from '../types';

export const sampleUser: User = {
  id: '1',
  name: 'Sarah Chen',
  email: 'sarah.chen@microsoft.com',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
  location: 'Redmond, WA',
  interests: ['Tech', 'Hiking', 'Cooking', 'Fashion'],
  usageIntent: 'both',
  joinedAt: new Date('2024-01-15'),
  sustainabilityScore: 85
};

export const sampleListings: Listing[] = [
  {
    id: '1',
    title: 'Microsoft Surface Laptop Studio',
    description: 'Barely used Surface Laptop Studio. Perfect for designers and developers. Comes with Surface Pen and original packaging.',
    price: 1200,
    isFree: false,
    isRental: false,
    isDonation: false,
    category: 'electronics',
    imageUrl: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=300&fit=crop',
    sellerId: '2',
    sellerName: 'Alex Johnson',
    sellerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    createdAt: new Date('2024-06-20'),
    status: 'available',
    sustainabilityImpact: {
      co2Saved: 180,
      materialsReused: ['Aluminum', 'Electronics', 'Packaging']
    }
  },
  {
    id: '2',
    title: 'Professional Camera Kit',
    description: 'Canon EOS R5 with 24-70mm lens. Perfect for content creation and photography projects. Available for rent.',
    price: 50,
    isFree: false,
    isRental: true,
    isDonation: false,
    category: 'equipment',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=300&fit=crop',
    sellerId: '3',
    sellerName: 'Maria Rodriguez',
    sellerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    createdAt: new Date('2024-06-18'),
    availability: {
      startDate: new Date('2024-06-25'),
      endDate: new Date('2024-07-10')
    },
    status: 'available',
    sustainabilityImpact: {
      co2Saved: 25,
      materialsReused: ['Electronics', 'Optical Glass']
    }
  },
  {
    id: '3',
    title: 'Work From Home Desk Setup',
    description: 'Complete desk setup including monitor arm, keyboard tray, and cable management. Donations go to local schools.',
    price: 0,
    isFree: true,
    isRental: false,
    isDonation: true,
    category: 'equipment',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop',
    sellerId: '4',
    sellerName: 'David Kim',
    sellerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    createdAt: new Date('2024-06-15'),
    status: 'available',
    sustainabilityImpact: {
      co2Saved: 120,
      materialsReused: ['Wood', 'Metal', 'Plastic']
    }
  },
  {
    id: '4',
    title: 'Designer Winter Jacket',
    description: 'High-quality Patagonia jacket, size M. Perfect for Seattle weather. Gently used, excellent condition.',
    price: 80,
    isFree: false,
    isRental: false,
    isDonation: false,
    category: 'apparel',
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop',
    sellerId: '5',
    sellerName: 'Emily Watson',
    sellerAvatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face',
    createdAt: new Date('2024-06-22'),
    status: 'available',
    sustainabilityImpact: {
      co2Saved: 45,
      materialsReused: ['Synthetic Fabric', 'Down']
    }
  },
  {
    id: '5',
    title: 'Gaming Console & Accessories',
    description: 'Xbox Series X with extra controllers and games. Great for team building events or personal use.',
    price: 35,
    isFree: false,
    isRental: true,
    isDonation: false,
    category: 'electronics',
    imageUrl: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=400&h=300&fit=crop',
    sellerId: '6',
    sellerName: 'Ryan Thompson',
    sellerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    createdAt: new Date('2024-06-19'),
    availability: {
      startDate: new Date('2024-06-26'),
      endDate: new Date('2024-07-05')
    },
    status: 'available',
    sustainabilityImpact: {
      co2Saved: 75,
      materialsReused: ['Electronics', 'Plastic']
    }
  },
  {
    id: '6',
    title: 'Kitchen Appliance Bundle',
    description: 'Air fryer, blender, and coffee maker. All items work perfectly. Moving apartments and need to downsize.',
    price: 0,
    isFree: true,
    isRental: false,
    isDonation: true,
    category: 'home',
    imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    sellerId: '7',
    sellerName: 'Lisa Park',
    sellerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face',
    createdAt: new Date('2024-06-21'),
    status: 'available',
    sustainabilityImpact: {
      co2Saved: 95,
      materialsReused: ['Steel', 'Plastic', 'Electronics']
    }
  }
];

export const samplePosts: Post[] = [
  {
    id: '1',
    authorId: '8',
    authorName: 'John Miller',
    authorAvatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
    content: 'Looking for a standing desk converter for my home office. Anyone have one they\'re not using? Happy to pay or trade!',
    category: 'equipment',
    createdAt: new Date('2024-06-23'),
    responses: 3,
    canCreateListing: true
  },
  {
    id: '2',
    authorId: '9',
    authorName: 'Anna Foster',
    authorAvatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
    content: 'Has anyone tried the new sustainability tracking feature? Love seeing how much CO₂ we\'re saving as a community! 🌱',
    createdAt: new Date('2024-06-22'),
    responses: 7,
    canCreateListing: false
  },
  {
    id: '3',
    authorId: '10',
    authorName: 'Michael Chang',
    authorAvatar: 'https://images.unsplash.com/photo-1474176857210-7287d38d27c6?w=150&h=150&fit=crop&crop=face',
    content: 'Need professional interview attire (suit, size 42R). Have a big presentation next week. Can rent or buy!',
    category: 'apparel',
    createdAt: new Date('2024-06-21'),
    responses: 2,
    canCreateListing: true
  }
];

export const sustainabilityStats: SustainabilityStats = {
  co2Saved: 1247,
  itemsTraded: 156,
  donationsReceived: 23,
  partnersSupported: ['Boys & Girls Club', 'Seattle Goodwill', 'Redmond Community Center', 'Tech for All']
};
