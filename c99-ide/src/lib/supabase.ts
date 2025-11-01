// Supabase client configuration
import { createClient } from '@supabase/supabase-js';

// These will be replaced with actual values after Supabase setup
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Check if Supabase is properly configured
const isSupabaseConfigured = () => {
  return Boolean(supabaseUrl && supabaseAnonKey);
};

// Type definitions for our database
export interface C99File {
  id: string;
  user_id?: string;
  file_name: string;
  file_path: string;
  content: string;
  language: string;
  created_at: string;
  updated_at: string;
  is_public: boolean;
}

export interface C99Project {
  id: string;
  user_id?: string;
  project_name: string;
  description?: string;
  created_at: string;
  updated_at: string;
  is_public: boolean;
}

export interface CompilationResult {
  id?: string;
  user_id?: string;
  file_id?: string;
  source_code: string;
  stdout: string;
  stderr: string;
  compile_output: string;
  status: string;
  status_id: number; // Judge0 status ID
  exit_code: number | null;
  exit_signal: number | null;
  time: string | null; // Judge0 returns time as string (seconds)
  memory: number | null; // Judge0 returns memory in KB
  time_ms: number | null; // For database storage
  memory_kb: number | null; // For database storage
  created_at?: string;
}

// API functions for C99 compilation
export async function compileC99Code(sourceCode: string, stdin: string = ''): Promise<CompilationResult> {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase not configured. See BACKEND_SETUP.md for instructions.');
  }

  try {
    const { data, error } = await supabase.functions.invoke('compile-c99', {
      body: {
        source_code: sourceCode,
        stdin: stdin,
        language_id: 50, // C (GCC 9.2.0)
      },
    });

    if (error) throw error;

    return data.data;
  } catch (error) {
    console.error('Compilation error:', error);
    throw error;
  }
}

// API functions for AI chatbot
export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function sendChatMessage(
  message: string,
  conversationHistory: ChatMessage[] = []
): Promise<string> {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase not configured. See BACKEND_SETUP.md for instructions.');
  }

  try {
    const { data, error } = await supabase.functions.invoke('ai-chatbot', {
      body: {
        message: message,
        conversation_history: conversationHistory,
      },
    });

    if (error) throw error;

    return data.data.message;
  } catch (error) {
    console.error('AI Chatbot error:', error);
    throw error;
  }
}

// File storage functions
export async function saveFile(file: Omit<C99File, 'id' | 'created_at' | 'updated_at'>): Promise<C99File> {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase not configured. See BACKEND_SETUP.md for instructions.');
  }

  const { data, error } = await supabase
    .from('c99_files')
    .insert([file])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateFile(id: string, updates: Partial<C99File>): Promise<C99File> {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase not configured. See BACKEND_SETUP.md for instructions.');
  }

  const { data, error } = await supabase
    .from('c99_files')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function loadFiles(userId?: string): Promise<C99File[]> {
  if (!isSupabaseConfigured()) {
    return []; // Return empty array if not configured
  }

  let query = supabase.from('c99_files').select('*').order('updated_at', { ascending: false });

  if (userId) {
    query = query.eq('user_id', userId);
  } else {
    query = query.is('user_id', null); // Load anonymous files if no user
  }

  const { data, error } = await query;

  if (error) throw error;
  return data || [];
}

export async function deleteFile(id: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase not configured. See BACKEND_SETUP.md for instructions.');
  }

  const { error } = await supabase.from('c99_files').delete().eq('id', id);

  if (error) throw error;
}

// Save compilation to history
export async function saveCompilationHistory(
  result: Omit<CompilationResult, 'id' | 'created_at'>
): Promise<CompilationResult> {
  const { data, error } = await supabase
    .from('compilation_history')
    .insert([result])
    .select()
    .single();

  if (error) throw error;
  return data;
}
