import type { User, Service, Category, Review, Message, Conversation } from './types';
import { PlaceHolderImages } from './placeholder-images';
import { Brush, Code, Film, Megaphone, Mic, PenTool, BotMessageSquare } from 'lucide-react';

const findImage = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  if (!img) return { imageUrl: 'https://picsum.photos/seed/error/200/200', imageHint: 'placeholder' };
  return { imageUrl: img.imageUrl, imageHint: img.imageHint };
};

export const users: User[] = [
  { id: 'u1', name: 'Alice Johnson', username: 'alicej', avatarUrl: findImage('user-1').imageUrl, bio: 'Award-winning graphic designer with 10+ years of experience in branding and digital art. Passionate about creating visuals that tell a story.', rating: 4.9, reviewsCount: 152 },
  { id: 'u2', name: 'Bob Williams', username: 'bobw', avatarUrl: findImage('user-2').imageUrl, bio: 'Full-stack web developer specializing in React, Next.js, and Node.js. I build fast, scalable, and user-friendly web applications.', rating: 5.0, reviewsCount: 89 },
  { id: 'u3', name: 'Charlie Brown', username: 'charlieb', avatarUrl: findImage('user-3').imageUrl, bio: 'Professional content writer and editor for tech startups. I help brands communicate their message clearly and effectively.', rating: 4.8, reviewsCount: 230 },
  { id: 'u4', name: 'Diana Prince', username: 'dianap', avatarUrl: findImage('user-4').imageUrl, bio: 'SEO expert and digital marketing strategist with a track record of driving organic growth and increasing online visibility for businesses.', rating: 4.9, reviewsCount: 112 },
];

export const services: Service[] = [
  { id: 's1', title: 'I will design a stunning modern logo', description: '...', category: 'Graphics & Design', price: 150, turnaroundTime: '3 days', rating: 4.9, reviewsCount: 88, seller: users[0], ...findImage('service-1') },
  { id: 's2', title: 'I will build a responsive website with Next.js', description: '...', category: 'Programming & Tech', price: 800, turnaroundTime: '14 days', rating: 5.0, reviewsCount: 54, seller: users[1], ...findImage('service-2') },
  { id: 's3', title: 'I will write compelling blog posts for your brand', description: '...', category: 'Writing & Translation', price: 75, turnaroundTime: '2 days', rating: 4.8, reviewsCount: 120, seller: users[2], ...findImage('service-3') },
  { id: 's4', title: 'I will optimize your website for search engines', description: '...', category: 'Digital Marketing', price: 350, turnaroundTime: '7 days', rating: 4.9, reviewsCount: 76, seller: users[3], ...findImage('service-4') },
  { id: 's5', title: 'I will professionally edit your video content', description: '...', category: 'Video & Animation', price: 200, turnaroundTime: '5 days', rating: 4.9, reviewsCount: 65, seller: users[0], ...findImage('service-5') },
  { id: 's6', title: 'I will manage your social media accounts', description: '...', category: 'Digital Marketing', price: 500, turnaroundTime: '30 days', rating: 4.9, reviewsCount: 43, seller: users[3], ...findImage('service-6') },
  { id: 's7', title: 'I will develop a native mobile app', description: '...', category: 'Programming & Tech', price: 2500, turnaroundTime: '30 days', rating: 5.0, reviewsCount: 31, seller: users[1], ...findImage('service-7') },
  { id: 's8', title: 'I will create a modern UI/UX design for your app', description: '...', category: 'Graphics & Design', price: 600, turnaroundTime: '10 days', rating: 4.9, reviewsCount: 92, seller: users[0], ...findImage('service-8') },
];

export const categories: Category[] = [
  { id: 'c1', name: 'Graphics & Design', icon: Brush },
  { id: 'c2', name: 'Programming & Tech', icon: Code },
  { id: 'c3', name: 'Digital Marketing', icon: Megaphone },
  { id: 'c4', name: 'Video & Animation', icon: Film },
  { id: 'c5', name: 'Writing & Translation', icon: PenTool },
  { id: 'c6', name: 'Music & Audio', icon: Mic },
  { id: 'c7', name: 'AI Services', icon: BotMessageSquare },
];

export const reviews: Review[] = [
    { id: 'r1', serviceId: 's1', author: users[1], rating: 5, comment: 'Alice delivered an exceptional logo that perfectly captured our brand identity. Highly recommended!', createdAt: '2 weeks ago' },
    { id: 'r2', serviceId: 's2', author: users[0], rating: 5, comment: 'Bob is a wizard! The website he built for us is fast, beautiful, and works flawlessly. A true professional.', createdAt: '1 month ago' },
    { id: 'r3', serviceId: 's8', author: users[2], rating: 5, comment: 'Incredible UI/UX work. The app is so intuitive now. Thank you, Alice!', createdAt: '3 days ago' },
];

export const conversations: Conversation[] = [
    { id: 'conv1', participant: users[0], lastMessage: 'Sounds great, I will get started right away.', lastMessageTimestamp: '5m ago', unreadCount: 0 },
    { id: 'conv2', participant: users[1], lastMessage: 'Can you provide the assets for the new pages?', lastMessageTimestamp: '1h ago', unreadCount: 2 },
    { id: 'conv3', participant: users[2], lastMessage: 'Yes, the first draft is ready for your review.', lastMessageTimestamp: 'yesterday', unreadCount: 0 },
];

export const messages: Message[] = [
    { id: 'm1', sender: 'other', text: 'Hey, I was wondering if you could help me with a project.', timestamp: '10:00 AM', avatarUrl: users[1].avatarUrl },
    { id: 'm2', sender: 'user', text: 'Sure, what do you have in mind?', timestamp: '10:01 AM', avatarUrl: users[3].avatarUrl },
    { id: 'm3', sender: 'other', text: 'I need a fast and responsive website for my e-commerce store.', timestamp: '10:02 AM', avatarUrl: users[1].avatarUrl },
    { id: 'm4', sender: 'user', text: 'I can definitely do that. My Next.js package is perfect for e-commerce performance.', timestamp: '10:03 AM', avatarUrl: users[3].avatarUrl },
    { id: 'm5', sender: 'other', text: 'Can you provide the assets for the new pages?', timestamp: '10:05 AM', avatarUrl: users[1].avatarUrl },
];
