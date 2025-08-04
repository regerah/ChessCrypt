import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, User, Notification, UIConfig } from '@/types';

interface AppStore extends AppState {
  // Actions
  setCurrentUser: (user: User | undefined) => void;
  setActiveGame: (game: any) => void;
  setSelectedMessage: (message: any) => void;
  setIsEncrypting: (isEncrypting: boolean) => void;
  setIsDecrypting: (isDecrypting: boolean) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  markNotificationAsRead: (id: string) => void;
  
  // UI Configuration
  theme: 'dark' | 'light' | 'auto';
  setTheme: (theme: 'dark' | 'light' | 'auto') => void;
  animations: boolean;
  setAnimations: (animations: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (soundEnabled: boolean) => void;
  notifications: boolean;
  setNotifications: (notifications: boolean) => void;
  language: string;
  setLanguage: (language: string) => void;
  
  // Security
  quantumThreatDetected: boolean;
  setQuantumThreatDetected: (detected: boolean) => void;
  lastKeyRotation: Date | null;
  setLastKeyRotation: (date: Date) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      isEncrypting: false,
      isDecrypting: false,
      notifications: [],
      
      // UI Configuration
      theme: 'dark',
      animations: true,
      soundEnabled: true,
      notifications: true,
      language: 'en',
      
      // Security
      quantumThreatDetected: false,
      lastKeyRotation: null,
      
      // Actions
      setCurrentUser: (user) => set({ currentUser: user }),
      setActiveGame: (game) => set({ activeGame: game }),
      setSelectedMessage: (message) => set({ selectedMessage: message }),
      setIsEncrypting: (isEncrypting) => set({ isEncrypting }),
      setIsDecrypting: (isDecrypting) => set({ isDecrypting }),
      
      addNotification: (notification) => {
        const newNotification: Notification = {
          id: Math.random().toString(36).substring(2),
          timestamp: new Date(),
          read: false,
          ...notification,
        };
        set((state) => ({
          notifications: [...state.notifications, newNotification],
        }));
      },
      
      removeNotification: (id) => {
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        }));
      },
      
      markNotificationAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        }));
      },
      
      // UI Configuration actions
      setTheme: (theme) => set({ theme }),
      setAnimations: (animations) => set({ animations }),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setNotifications: (notifications) => set({ notifications }),
      setLanguage: (language) => set({ language }),
      
      // Security actions
      setQuantumThreatDetected: (detected) => set({ quantumThreatDetected: detected }),
      setLastKeyRotation: (date) => set({ lastKeyRotation: date }),
    }),
    {
      name: 'chesscrypt-store',
      partialize: (state) => ({
        theme: state.theme,
        animations: state.animations,
        soundEnabled: state.soundEnabled,
        notifications: state.notifications,
        language: state.language,
        lastKeyRotation: state.lastKeyRotation,
      }),
    }
  )
); 