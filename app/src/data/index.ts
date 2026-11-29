import { isCloud, supabase } from '../lib/supabase';
import type { DataBackend } from './backend';
import { localBackend } from './localBackend';
import { createSupabaseBackend } from './supabaseBackend';
import { withOfflineCache } from './offlineCache';

export const dataBackend: DataBackend = isCloud && supabase ? withOfflineCache(createSupabaseBackend(supabase)) : localBackend;
