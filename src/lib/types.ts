export interface User {
  id: string;
  username: string;
  name: string;
  avatarUrl: string;
  rating?: number;
  reviewCount?: number;
  isVerified?: boolean;
  isPro?: boolean;
  skills?: { name: string; icon?: React.ElementType }[];
  location?: string;
  memberSince?: string;
  avgResponseTime?: string;
  lastDelivery?: string;
  about?: string;
}

export interface Story {
  id: string;
  user: User;
  imageUrl?: string;
  content?: string;
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  createdAt: string;
}

export interface SwapPost {
  id: string;
  user: User;
  needs: string;
  offers: string;
  tags: string[];
  createdAt: string;
  comments: Comment[];
}
