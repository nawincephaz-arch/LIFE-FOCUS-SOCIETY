
export enum UserRole {
  GUEST = 'GUEST',
  USER = 'USER',
  ADMIN = 'ADMIN',
  CREATOR = 'CREATOR'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  imageUrl: string;
  date: string;
  type: 'written' | 'video';
  videoUrl?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl: string;
}

export interface Interaction {
  id: string;
  userId: string;
  type: 'prayer' | 'qa';
  content: string;
  status: 'pending' | 'addressed';
  timestamp: string;
  private: boolean;
}

export interface Donation {
  id: string;
  amount: number;
  date: string;
  purpose: string;
}
