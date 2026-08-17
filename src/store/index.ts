import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AppState, UserProfile, Task, Homework, EventItem, GoodDeed, Goal, JournalEntry, PrayerSettings, MoodType, ThemeType, AvatarType } from '@/types';
import { DEFAULT_CITY, STORE_VERSION } from '@/lib/constants';

const defaultPrayerSettings: PrayerSettings = {
  city: DEFAULT_CITY,
  calculationMethod: 2, // MuslimWorldLeague
  asrMethod: 'standard',
  adjustments: {
    Fajr: 0,
    Dhuhr: 0,
    Asr: 0,
    Maghrib: 0,
    Isha: 0,
  },
};

const defaultProfile: UserProfile = {
  name: '',
  avatar: 'dusty-rose',
  theme: 'ivory-garden',
  prayerSettings: defaultPrayerSettings,
  onboardingCompleted: false,
};

const initialState: AppState = {
  profile: defaultProfile,
  tasks: [],
  homework: [],
  events: [],
  goodDeeds: [],
  goals: [],
  journal: [],
  storeVersion: STORE_VERSION,
};

type NooraStore = AppState & {
  // Profile actions
  setProfileName: (name: string) => void;
  setAvatar: (avatar: AvatarType) => void;
  setTheme: (theme: ThemeType) => void;
  updatePrayerSettings: (settings: Partial<PrayerSettings>) => void;
  completeOnboarding: () => void;

  // Task actions
  addTask: (task: Omit<Task, 'id' | 'completed'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  editTask: (id: string, updates: Partial<Task>) => void;

  // Homework actions
  addHomework: (homework: Omit<Homework, 'id' | 'completed'>) => void;
  toggleHomework: (id: string) => void;
  deleteHomework: (id: string) => void;
  editHomework: (id: string, updates: Partial<Homework>) => void;

  // Event actions
  addEvent: (event: Omit<EventItem, 'id'>) => void;
  deleteEvent: (id: string) => void;
  editEvent: (id: string, updates: Partial<EventItem>) => void;

  // GoodDeed actions
  addGoodDeed: (deed: Omit<GoodDeed, 'id' | 'completed'>) => void;
  toggleGoodDeed: (id: string) => void;
  deleteGoodDeed: (id: string) => void;

  // Goal actions
  addGoal: (goal: Omit<Goal, 'id' | 'completed' | 'createdAt'>) => void;
  toggleGoal: (id: string) => void;
  deleteGoal: (id: string) => void;

  // Journal actions
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  deleteJournalEntry: (id: string) => void;

  // Reset
  resetAll: () => void;
};

export const useNooraStore = create<NooraStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Profile actions
      setProfileName: (name) =>
        set((state) => ({
          profile: { ...state.profile, name },
        })),

      setAvatar: (avatar) =>
        set((state) => ({
          profile: { ...state.profile, avatar },
        })),

      setTheme: (theme) =>
        set((state) => ({
          profile: { ...state.profile, theme },
        })),

      updatePrayerSettings: (settings) =>
        set((state) => ({
          profile: {
            ...state.profile,
            prayerSettings: {
              ...state.profile.prayerSettings,
              ...settings,
            },
          },
        })),

      completeOnboarding: () =>
        set((state) => ({
          profile: { ...state.profile, onboardingCompleted: true },
        })),

      // Task actions
      addTask: (task) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            { ...task, id: crypto.randomUUID(), completed: false },
          ],
        })),

      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),

      editTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      // Homework actions
      addHomework: (homework) =>
        set((state) => ({
          homework: [
            ...state.homework,
            { ...homework, id: crypto.randomUUID(), completed: false },
          ],
        })),

      toggleHomework: (id) =>
        set((state) => ({
          homework: state.homework.map((h) =>
            h.id === id ? { ...h, completed: !h.completed } : h
          ),
        })),

      deleteHomework: (id) =>
        set((state) => ({
          homework: state.homework.filter((h) => h.id !== id),
        })),

      editHomework: (id, updates) =>
        set((state) => ({
          homework: state.homework.map((h) =>
            h.id === id ? { ...h, ...updates } : h
          ),
        })),

      // Event actions
      addEvent: (event) =>
        set((state) => ({
          events: [...state.events, { ...event, id: crypto.randomUUID() }],
        })),

      deleteEvent: (id) =>
        set((state) => ({
          events: state.events.filter((e) => e.id !== id),
        })),

      editEvent: (id, updates) =>
        set((state) => ({
          events: state.events.map((e) =>
            e.id === id ? { ...e, ...updates } : e
          ),
        })),

      // GoodDeed actions
      addGoodDeed: (deed) =>
        set((state) => ({
          goodDeeds: [
            ...state.goodDeeds,
            { ...deed, id: crypto.randomUUID(), completed: false },
          ],
        })),

      toggleGoodDeed: (id) =>
        set((state) => ({
          goodDeeds: state.goodDeeds.map((d) =>
            d.id === id ? { ...d, completed: !d.completed } : d
          ),
        })),

      deleteGoodDeed: (id) =>
        set((state) => ({
          goodDeeds: state.goodDeeds.filter((d) => d.id !== id),
        })),

      // Goal actions
      addGoal: (goal) =>
        set((state) => ({
          goals: [
            ...state.goals,
            { ...goal, id: crypto.randomUUID(), completed: false, createdAt: new Date().toISOString() },
          ],
        })),

      toggleGoal: (id) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id ? { ...g, completed: !g.completed } : g
          ),
        })),

      deleteGoal: (id) =>
        set((state) => ({
          goals: state.goals.filter((g) => g.id !== id),
        })),

      // Journal actions
      addJournalEntry: (entry) =>
        set((state) => ({
          journal: [
            ...state.journal,
            { ...entry, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
          ],
        })),

      deleteJournalEntry: (id) =>
        set((state) => ({
          journal: state.journal.filter((j) => j.id !== id),
        })),

      // Reset
      resetAll: () => set(initialState),
    }),
    {
      name: 'noora-storage',
      storage: createJSONStorage(() => localStorage),
      version: STORE_VERSION,
    }
  )
);
