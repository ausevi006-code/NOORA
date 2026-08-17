import { City } from '@/types';

export const CITIES: City[] = [
  {
    name: 'Назрань',
    country: 'Россия',
    latitude: 43.2269,
    longitude: 44.7664,
    timezone: 'Europe/Moscow',
  },
  {
    name: 'Москва',
    country: 'Россия',
    latitude: 55.7558,
    longitude: 37.6173,
    timezone: 'Europe/Moscow',
  },
  {
    name: 'Грозный',
    country: 'Россия',
    latitude: 43.3181,
    longitude: 45.6986,
    timezone: 'Europe/Moscow',
  },
  {
    name: 'Махачкала',
    country: 'Россия',
    latitude: 42.9849,
    longitude: 47.5047,
    timezone: 'Europe/Moscow',
  },
  {
    name: 'Казань',
    country: 'Россия',
    latitude: 55.7961,
    longitude: 49.1064,
    timezone: 'Europe/Moscow',
  },
];

export const DEFAULT_CITY: City = CITIES[0]; // Назрань

export const AVATARS: { id: string; name: string; color: string }[] = [
  { id: 'dusty-rose', name: 'Dusty Rose', color: '#D6B7B8' },
  { id: 'ivory', name: 'Ivory', color: '#E6D7CB' },
  { id: 'sage', name: 'Sage', color: '#C9D2C2' },
  { id: 'lavender', name: 'Lavender', color: '#DDD2E5' },
  { id: 'powder-blue', name: 'Powder Blue', color: '#C9D9E3' },
  { id: 'peach', name: 'Peach', color: '#E7C6B5' },
  { id: 'taupe', name: 'Taupe', color: '#B3A098' },
  { id: 'wine', name: 'Wine', color: '#74324B' },
];

export const THEMES: { 
  id: string; 
  name: string; 
  background: string; 
  accent: string;
  description: string;
}[] = [
  { 
    id: 'ivory-garden', 
    name: 'Ivory Garden', 
    background: '#FDFBF7', 
    accent: '#B8AA9E',
    description: 'Tiny cream flowers'
  },
  { 
    id: 'rose-dust', 
    name: 'Rose Dust', 
    background: '#FCF8F7', 
    accent: '#CFAFB3',
    description: 'Tiny dusty-pink flowers'
  },
  { 
    id: 'lavender-mist', 
    name: 'Lavender Mist', 
    background: '#FAF8FC', 
    accent: '#BEB0C9',
    description: 'Small lavender sprigs'
  },
  { 
    id: 'sage-bloom', 
    name: 'Sage Bloom', 
    background: '#FAFBF8', 
    accent: '#AEB9A7',
    description: 'Cream flowers + muted sage leaves'
  },
  { 
    id: 'peach-blossom', 
    name: 'Peach Blossom', 
    background: '#FCF9F6', 
    accent: '#D8B8A7',
    description: 'Tiny peach blossoms'
  },
  { 
    id: 'wine-petals', 
    name: 'Wine Petals', 
    background: '#FCF8F9', 
    accent: '#74324B',
    description: 'Tiny wine petals'
  },
  { 
    id: 'blue-meadow', 
    name: 'Blue Meadow', 
    background: '#F8FAFB', 
    accent: '#A9BBC8',
    description: 'Tiny pale-blue wildflowers'
  },
  { 
    id: 'taupe-botanical', 
    name: 'Taupe Botanical', 
    background: '#FBF9F7', 
    accent: '#B3A098',
    description: 'Cream/taupe botanical pattern'
  },
];

export const GOOD_DEED_IDEAS: string[] = [
  'Помочь дома',
  'Позвонить родственнику',
  'Сделать доброе дело незаметно',
  'Поддержать подругу',
  'Навести порядок',
];

export const GOAL_PLACEHOLDERS: string[] = [
  'Закончить книгу',
  'Подготовиться к контрольной',
  'Заниматься английским 20 минут',
];

export const AZKAR_CATEGORIES = [
  { id: 'morning', name: 'Утренние' },
  { id: 'evening', name: 'Вечерние' },
  { id: 'after-prayer', name: 'После намаза' },
  { id: 'before-sleep', name: 'Перед сном' },
  { id: 'after-waking', name: 'После пробуждения' },
  { id: 'leaving-home', name: 'При выходе из дома' },
  { id: 'entering-home', name: 'При входе в дом' },
  { id: 'before-eating', name: 'Перед едой' },
  { id: 'after-eating', name: 'После еды' },
];

export const NURA_QUICK_PROMPTS: string[] = [
  'Составь мой день',
  'Что у меня осталось?',
  'Помоги начать учиться',
  'Как распределить вечер?',
  'Что можно сделать доброго?',
];

export const STORE_VERSION = 1;
