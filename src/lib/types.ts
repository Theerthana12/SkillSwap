export type User = {
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  bio: string;
  rating: number;
  reviewsCount: number;
};

export type Review = {
  id: string;
  serviceId: string;
  author: User;
  rating: number;
  comment: string;
  createdAt: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  turnaroundTime: string;
  rating: number;
  reviewsCount: number;
  seller: User;
  imageUrl: string;
  imageHint: string;
};

export type Category = {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type Message = {
  id: string;
  sender: 'user' | 'other';
  text: string;
  timestamp: string;
  avatarUrl: string;
};

export type Conversation = {
  id: string;
  participant: User;
  lastMessage: string;
  lastMessageTimestamp: string;
  unreadCount: number;
};
