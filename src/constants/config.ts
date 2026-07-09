import Constants from 'expo-constants';

export const SUPABASE_URL = Constants.expoConfig?.extra?.supabaseUrl as string;
export const SUPABASE_ANON_KEY = Constants.expoConfig?.extra?.supabaseAnonKey as string;

export const COLORS = {
  primary: '#6C63FF',
  background: '#0F0F0F',
  surface: '#1A1A1A',
  card: '#242424',
  text: '#FFFFFF',
  textSecondary: '#9E9E9E',
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  border: '#2C2C2C',
} as const;
