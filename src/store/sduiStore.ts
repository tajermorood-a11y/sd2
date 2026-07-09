import { create } from 'zustand';
import { SDUIScreen } from '../types/sdui';
import { fetchScreen } from '../services/sduiService';

interface SDUIStore {
  screens: Record<string, SDUIScreen>;
  loading: Record<string, boolean>;
  error: Record<string, string | null>;
  loadScreen: (key: string) => Promise<void>;
  refreshScreen: (key: string) => Promise<void>;
}

export const useSDUIStore = create<SDUIStore>((set, get) => ({
  screens: {},
  loading: {},
  error: {},

  loadScreen: async (key) => {
    // إذا محملة مسبقاً لا تعيد
    if (get().screens[key]) return;
    await get().refreshScreen(key);
  },

  refreshScreen: async (key) => {
    set((s) => ({ loading: { ...s.loading, [key]: true }, error: { ...s.error, [key]: null } }));
    try {
      const screen = await fetchScreen(key);
      if (screen) {
        set((s) => ({ screens: { ...s.screens, [key]: screen } }));
      } else {
        set((s) => ({ error: { ...s.error, [key]: 'الشاشة غير موجودة' } }));
      }
    } catch {
      set((s) => ({ error: { ...s.error, [key]: 'خطأ في الاتصال' } }));
    } finally {
      set((s) => ({ loading: { ...s.loading, [key]: false } }));
    }
  },
}));
