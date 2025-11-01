// Supabase client configuration
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://cbvgogwdgzutgbzwmxxe.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNidmdvZ3dkZ3p1dGdiendteHhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5Mzc0MDcsImV4cCI6MjA3NzUxMzQwN30.YiBvfQzTZtMOOINppjDAwaPHAmXamaU_tNQSnNJmMNA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Check if Supabase is properly configured
const isSupabaseConfigured = () => {
  return Boolean(supabaseUrl && supabaseAnonKey);
};

// AI Chat function
export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function sendAIChatMessage(message: string): Promise<string> {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase not configured.');
  }

  try {
    const { data, error } = await supabase.functions.invoke('ai-chat-assistant', {
      body: { message: message },
    });

    if (error) throw error;

    return data?.data?.response || 'I apologize, but I\'m having trouble processing your request right now.';
  } catch (error) {
    console.error('AI Chat error:', error);
    throw error;
  }
}