import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import { ThemeMode } from './theme';

// Secure storage adapter for Zustand
const secureStorage = {
  getItem: async (name: string): Promise<string | null> => {
    try {
      return await SecureStore.getItemAsync(name);
    } catch {
      return null;
    }
  },
  setItem: async (name: string, value: string): Promise<void> => {
    try {
      await SecureStore.setItemAsync(name, value);
    } catch {
      // Handle error silently
    }
  },
  removeItem: async (name: string): Promise<void> => {
    try {
      await SecureStore.deleteItemAsync(name);
    } catch {
      // Handle error silently
    }
  },
};

// Auth slice
interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  setToken: (token: string | null) => void;
  logout: () => void;
}

// User slice
interface UserState {
  name: string;
  email: string;
  emergencyContact: {
    name: string;
    phone: string;
  };
  updateUser: (data: Partial<UserState>) => void;
}

// UI slice
interface UIState {
  theme: ThemeMode;
  fontScale: number;
  highContrast: boolean;
  setTheme: (theme: ThemeMode) => void;
  setFontScale: (scale: number) => void;
  setHighContrast: (enabled: boolean) => void;
}

// Documents slice
interface Document {
  id: string;
  name: string;
  uri: string;
  type: string;
  size: number;
  tags: string[];
  uploadedAt: Date;
}

interface DocumentsState {
  documents: Document[];
  addDocument: (doc: Omit<Document, 'id' | 'uploadedAt'>) => void;
  removeDocument: (id: string) => void;
  updateDocument: (id: string, updates: Partial<Document>) => void;
}

// Health slice
interface SymptomEntry {
  id: string;
  date: Date;
  fatigue: number;
  mobility: number;
  mood: number;
  notes?: string;
}

interface Medication {
  id: string;
  name: string;
  dosage: string;
  times: string[];
  enabled: boolean;
}

interface HealthState {
  symptoms: SymptomEntry[];
  medications: Medication[];
  addSymptom: (symptom: Omit<SymptomEntry, 'id'>) => void;
  updateMedication: (id: string, updates: Partial<Medication>) => void;
  toggleMedication: (id: string) => void;
}

// Auth store
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      isAuthenticated: false,
      setToken: (token) => set({ token, isAuthenticated: !!token }),
      logout: () => set({ token: null, isAuthenticated: false }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => secureStorage),
    }
  )
);

// User store
export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      name: 'John Doe',
      email: 'john@example.com',
      emergencyContact: {
        name: 'Jane Doe',
        phone: '+1 (555) 123-4567',
      },
      updateUser: (data) => set((state) => ({ ...state, ...data })),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => secureStorage),
    }
  )
);

// UI store
export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'light',
      fontScale: 1,
      highContrast: false,
      setTheme: (theme) => set({ theme }),
      setFontScale: (fontScale) => set({ fontScale }),
      setHighContrast: (highContrast) => set({ highContrast }),
    }),
    {
      name: 'ui-storage',
    }
  )
);

// Documents store
export const useDocumentsStore = create<DocumentsState>()(
  persist(
    (set) => ({
      documents: [],
      addDocument: (doc) =>
        set((state) => ({
          documents: [
            ...state.documents,
            {
              ...doc,
              id: Date.now().toString(),
              uploadedAt: new Date(),
            },
          ],
        })),
      removeDocument: (id) =>
        set((state) => ({
          documents: state.documents.filter((d) => d.id !== id),
        })),
      updateDocument: (id, updates) =>
        set((state) => ({
          documents: state.documents.map((d) =>
            d.id === id ? { ...d, ...updates } : d
          ),
        })),
    }),
    {
      name: 'documents-storage',
      serialize: (state) => JSON.stringify(state, (_, value) => {
        if (value instanceof Date) {
          return { __type: 'Date', value: value.toISOString() };
        }
        return value;
      }),
      deserialize: (str) => JSON.parse(str, (_, value) => {
        if (value && value.__type === 'Date') {
          return new Date(value.value);
        }
        return value;
      }),
    }
  )
);

// Health store
export const useHealthStore = create<HealthState>()(
  persist(
    (set) => ({
      symptoms: [],
      medications: [
        {
          id: '1',
          name: 'Vitamin D3',
          dosage: '1000 IU',
          times: ['09:00'],
          enabled: true,
        },
        {
          id: '2',
          name: 'B12 Supplement',
          dosage: '500 mcg',
          times: ['09:00'],
          enabled: true,
        },
      ],
      addSymptom: (symptom) =>
        set((state) => ({
          symptoms: [
            { ...symptom, id: Date.now().toString() },
            ...state.symptoms,
          ],
        })),
      updateMedication: (id, updates) =>
        set((state) => ({
          medications: state.medications.map((m) =>
            m.id === id ? { ...m, ...updates } : m
          ),
        })),
      toggleMedication: (id) =>
        set((state) => ({
          medications: state.medications.map((m) =>
            m.id === id ? { ...m, enabled: !m.enabled } : m
          ),
        })),
    }),
    {
      name: 'health-storage',
      serialize: (state) => JSON.stringify(state, (_, value) => {
        if (value instanceof Date) {
          return { __type: 'Date', value: value.toISOString() };
        }
        return value;
      }),
      deserialize: (str) => JSON.parse(str, (_, value) => {
        if (value && value.__type === 'Date') {
          return new Date(value.value);
        }
        return value;
      }),
    }
  )
);
