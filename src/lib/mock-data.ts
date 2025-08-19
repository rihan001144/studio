import type { User, Story, SwapPost, Comment } from './types';

export const users: User[] = [
  { 
    id: 'u1', 
    username: 'alexdesign', 
    name: 'Alex Doe', 
    avatarUrl: 'https://placehold.co/100x100.png',
    rating: 4.9,
    reviewCount: 125,
    swapCount: 1500,
    skills: [
      { name: 'Logo Design', icon: 'Paintbrush' },
      { name: 'UI/UX', icon: 'Layout' },
      { name: 'Branding', icon: 'Megaphone' }
    ],
    location: 'New York, USA',
    memberSince: 'June 2023',
    avgResponseTime: '2 hours',
    lastDelivery: '1 day ago',
    about: 'Passionate designer and photographer helping startups build beautiful and functional products. I specialize in creating modern and minimalist designs.'
  },
  { 
    id: 'u2', 
    username: 'sarahdev', 
    name: 'Sarah Lee', 
    avatarUrl: 'https://placehold.co/100x100.png',
    swapCount: 2100,
    about: 'Full-stack developer with a love for creating efficient and scalable web applications.'
  },
  { 
    id: 'u3', 
    username: 'mikephoto', 
    name: 'Mike Ross', 
    avatarUrl: 'https://placehold.co/100x100.png',
    rating: 5.0,
    reviewCount: 88,
    swapCount: 150,
    skills: [
        { name: 'Photography', icon: 'Camera' },
        { name: 'Photo Editing', icon: 'PenTool' }
    ],
    location: 'London, UK',
    memberSince: 'Jan 2024',
    avgResponseTime: '5 hours',
    lastDelivery: '3 days ago',
    about: 'Capturing moments that last a lifetime. Experienced in portrait, event, and product photography.'
  },
  { 
    id: 'u4', 
    username: 'jenwriter', 
    name: 'Jen Carter', 
    avatarUrl: 'https://placehold.co/100x100.png',
    rating: 4.8,
    reviewCount: 210,
    swapCount: 600,
    skills: [
        { name: 'Copywriting', icon: 'Pencil' },
        { name: 'Content Strategy', icon: 'Megaphone' },
        { name: 'SEO', icon: 'Codepen' }
    ],
    location: 'Sydney, AUS',
    memberSince: 'Feb 2023',
    avgResponseTime: '1 hour',
    lastDelivery: '8 hours ago',
    about: 'I help businesses grow with compelling stories and effective content strategies. Let\'s create content that converts.'
  },
  { 
    id: 'u5', 
    username: 'brianmusic', 
    name: 'Brian Kim', 
    avatarUrl: 'https://placehold.co/100x100.png',
    swapCount: 25,
    about: 'Music producer and composer creating unique sounds for games and films.'
  },
];

export const stories: Story[] = [
  { id: 's1', user: users[0], imageUrl: 'https://placehold.co/300x500.png' },
  { id: 's2', user: users[1], content: 'Looking for a new project!' },
  { id: 's3', user: users[2], imageUrl: 'https://placehold.co/300x500.png' },
  { id: 's4', user: users[3], content: 'Just finished a new article.' },
  { id: 's5', user: users[4], imageUrl: 'https://placehold.co/300x500.png' },
  { id: 's6', user: users[1], imageUrl: 'https://placehold.co/300x500.png' },
  { id: 's7', user: users[3], content: 'Excited for the weekend!' },
];

const comments: Comment[] = [
  { id: 'c1', user: users[1], content: 'This sounds interesting! I can help with React.', createdAt: '2h ago' },
  { id: 'c2', user: users[2], content: 'I have some experience with this. Sent you a DM.', createdAt: '1h ago' },
];

export const posts: SwapPost[] = [
  {
    id: 'p1',
    user: users[0],
    needs: 'A web developer to help build a portfolio site using Next.js.',
    offers: 'Professional logo design and branding guidelines.',
    tags: ['webdev', 'nextjs', 'design', 'branding'],
    createdAt: '4h ago',
    comments: comments,
  },
  {
    id: 'p2',
    user: users[3],
    needs: 'A musician to create a short jingle for my new podcast.',
    offers: 'Copywriting and editing services for your website or blog.',
    tags: ['music', 'audio', 'writing', 'editing'],
    createdAt: '1d ago',
    comments: [],
  },
  {
    id: 'p3',
    user: users[2],
    needs: 'Help with social media marketing for my photography business.',
    offers: 'A professional photoshoot session (portraits, products, etc.).',
    tags: ['marketing', 'socialmedia', 'photography'],
    createdAt: '2d ago',
    comments: [
      { id: 'c3', user: users[0], content: 'I might be able to help. Let\'s connect!', createdAt: '2d ago' },
    ],
  },
  {
    id: 'p4',
    user: users[1],
    needs: 'Someone to proofread a technical document on software architecture.',
    offers: 'Code review or pair programming session (Python, TypeScript).',
    tags: ['proofreading', 'tech', 'code-review', 'python'],
    createdAt: '3d ago',
    comments: [],
  },
];
