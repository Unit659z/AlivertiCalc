import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vlhbwvjrhfbbtiqnbwzi.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZsaGJ3dmpyaGZiYnRpcW5id3ppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg2NDU4MTMsImV4cCI6MjA4NDIyMTgxM30.3BITOZ4LONagduUDPNsTLsfQczny_TOgdCvqhqZp7wU";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
