export interface City {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export type ReminderMode = "none" | "at_time" | "offset" | "custom";

export interface ReminderPreference {
  enabled: boolean;
  mode: ReminderMode;
  offsetMinutes?: number;
  customTime?: string;
}

export interface Task {
  id: string;
  title: string;
  date: string;
  startTime?: string;
  completed: boolean;
  reminderPreference?: ReminderPreference;
}

export interface Homework {
  id: string;
  subject: string;
  title: string;
  dueDate: string;
  dueTime?: string;
  completed: boolean;
  reminderPreference?: ReminderPreference;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time?: string;
  notes?: string;
  reminderPreference?: ReminderPreference;
}

export interface GoodDeed {
  id: string;
  title: string;
  date: string;
  completed: boolean;
}

export interface Goal {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  mood: MoodType;
  text: string;
  createdAt: string;
}

export type MoodType = 'happy' | 'calm' | 'neutral' | 'sad' | 'tired' | 'grateful';

export type PrayerName = 'Fajr' | 'Sunrise' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';

export interface PrayerTime {
  name: PrayerName;
  time: Date;
}

export interface PrayerSettings {
  city: City;
  calculationMethod: number;
  asrMethod: 'standard' | 'hanafi';
  adjustments: {
    Fajr: number;
    Dhuhr: number;
    Asr: number;
    Maghrib: number;
    Isha: number;
  };
}

export type AvatarType = 
  | 'dusty-rose'
  | 'ivory'
  | 'sage'
  | 'lavender'
  | 'powder-blue'
  | 'peach'
  | 'taupe'
  | 'wine';

export type ThemeType =
  | 'ivory-garden'
  | 'rose-dust'
  | 'lavender-mist'
  | 'sage-bloom'
  | 'peach-blossom'
  | 'wine-petals'
  | 'blue-meadow'
  | 'taupe-botanical';

export interface UserProfile {
  name: string;
  avatar: AvatarType;
  theme: ThemeType;
  prayerSettings: PrayerSettings;
  onboardingCompleted: boolean;
}

export interface AzkarCategory {
  id: string;
  name: string;
  count: number;
}

export interface AzkarItem {
  id: string;
  arabic?: string;
  transliteration?: string;
  translation?: string;
  count: number;
  source?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AppState {
  profile: UserProfile;
  tasks: Task[];
  homework: Homework[];
  events: EventItem[];
  goodDeeds: GoodDeed[];
  goals: Goal[];
  journal: JournalEntry[];
  storeVersion: number;
}
