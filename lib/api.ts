import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes (formerly cacheTime)
    },
  },
});

// Types
export interface NewsItem {
  id: string;
  title: string;
  source: string;
  summary: string;
  category: 'research' | 'lifestyle' | 'nutrition';
  url: string;
  publishedAt: Date;
}

export interface Appointment {
  id: string;
  title: string;
  date: Date;
  time: string;
  type: string;
}

// Mock data generators
const generateMockNews = (): NewsItem[] => [
  {
    id: '1',
    title: 'New Study Shows Promising Results for MS Treatment',
    source: 'MS Research Foundation',
    summary: 'Recent clinical trials demonstrate significant improvements in mobility and fatigue reduction.',
    category: 'research',
    url: 'https://example.com/news/1',
    publishedAt: new Date('2024-11-15'),
  },
  {
    id: '2',
    title: 'Mindfulness Practices for Daily Wellness',
    source: 'Wellness Weekly',
    summary: 'Simple meditation and breathing exercises can help manage stress and improve overall well-being.',
    category: 'lifestyle',
    url: 'https://example.com/news/2',
    publishedAt: new Date('2024-11-14'),
  },
  {
    id: '3',
    title: 'Anti-Inflammatory Foods to Include in Your Diet',
    source: 'Nutrition Today',
    summary: 'Discover foods rich in omega-3s and antioxidants that support MS management.',
    category: 'nutrition',
    url: 'https://example.com/news/3',
    publishedAt: new Date('2024-11-13'),
  },
  {
    id: '4',
    title: 'Exercise Guidelines for MS Patients',
    source: 'MS Society',
    summary: 'Learn about safe and effective exercise routines tailored for MS patients.',
    category: 'lifestyle',
    url: 'https://example.com/news/4',
    publishedAt: new Date('2024-11-12'),
  },
  {
    id: '5',
    title: 'Vitamin D Supplementation Study Update',
    source: 'Medical Research Journal',
    summary: 'Latest findings on vitamin D and its role in MS symptom management.',
    category: 'research',
    url: 'https://example.com/news/5',
    publishedAt: new Date('2024-11-10'),
  },
];

const generateMockAppointments = (): Appointment[] => [
  {
    id: '1',
    title: 'Neurology Checkup',
    date: new Date('2024-11-18'),
    time: '10:00',
    type: 'Consultation',
  },
  {
    id: '2',
    title: 'Physical Therapy',
    date: new Date('2024-11-24'),
    time: '14:00',
    type: 'Therapy',
  },
  {
    id: '3',
    title: 'MRI Scan',
    date: new Date('2024-12-01'),
    time: '09:30',
    type: 'Imaging',
  },
];

// Query keys
export const queryKeys = {
  news: (category?: string) => ['news', category] as const,
  appointments: () => ['appointments'] as const,
};

// API functions (mock with delays to simulate network)
export const api = {
  getNews: async (category?: string): Promise<NewsItem[]> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const news = generateMockNews();
    return category ? news.filter((item) => item.category === category) : news;
  },

  getAppointments: async (): Promise<Appointment[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return generateMockAppointments();
  },
};
