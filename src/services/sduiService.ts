import { supabase } from '../api/supabase';
import { SDUIScreen } from '../types/sdui';

export async function fetchScreen(screenKey: string): Promise<SDUIScreen | null> {
  const { data, error } = await supabase
    .from('sdui_screens')
    .select('*')
    .eq('screen_key', screenKey)
    .eq('is_active', true)
    .single();

  if (error || !data) return null;
  return data as SDUIScreen;
}

export async function fetchAllScreens(): Promise<SDUIScreen[]> {
  const { data, error } = await supabase
    .from('sdui_screens')
    .select('*')
    .eq('is_active', true)
    .order('created_at');

  if (error || !data) return [];
  return data as SDUIScreen[];
}
