
import { Article, Event, Interaction, UserRole, User } from '../types.ts';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'John Doe',
  email: 'john@example.com',
  role: UserRole.USER,
  avatar: 'https://picsum.photos/seed/user1/200'
};

export const MOCK_ADMIN: User = {
  id: 'a1',
  name: 'Admin Sarah',
  email: 'sarah@lifefocus.org',
  role: UserRole.ADMIN,
  avatar: 'https://picsum.photos/seed/admin1/200'
};

export const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'The Foundation of Faith',
    excerpt: 'Exploring the historical evidence for the life and resurrection of Jesus.',
    content: 'Full article content about faith foundations...',
    author: 'Dr. Robert Smith',
    category: 'Apologetics',
    imageUrl: 'https://picsum.photos/seed/faith1/800/400',
    date: '2023-10-25',
    type: 'written'
  },
  {
    id: '2',
    title: 'Finding Peace in Chaos',
    excerpt: 'A video sermon on maintaining spiritual focus during turbulent times.',
    content: 'A powerful message delivered at our annual conference.',
    author: 'Pastor Mary Williams',
    category: 'Sermons',
    imageUrl: 'https://picsum.photos/seed/peace1/800/400',
    date: '2023-11-02',
    type: 'video',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    id: '3',
    title: 'Science and Scripture',
    excerpt: 'How modern discoveries align with biblical truths.',
    content: 'Detailed discussion on science and faith...',
    author: 'Elizabeth Chen',
    category: 'Theology',
    imageUrl: 'https://picsum.photos/seed/science1/800/400',
    date: '2023-11-10',
    type: 'written'
  }
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Community Bible Study',
    description: 'Weekly gathering to dive deep into the Book of Romans.',
    date: 'Oct 28, 6:00 PM',
    location: 'Central Community Hall',
    imageUrl: 'https://picsum.photos/seed/event1/600/300'
  },
  {
    id: 'e2',
    title: 'Youth Retreat 2024',
    description: 'A weekend of spiritual growth and outdoor fellowship.',
    date: 'Nov 15 - Nov 17',
    location: 'Mountain View Campsite',
    imageUrl: 'https://picsum.photos/seed/event2/600/300'
  }
];
