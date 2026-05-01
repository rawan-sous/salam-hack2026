import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://tarpcgprvpqpvjtlzlsa.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRhcnBjZ3BydnBxcHZqdGx6bHNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzczODA1MTQsImV4cCI6MjA5Mjk1NjUxNH0.xP-KNG9zenlRINSaKS2HP4_z_yxNFRnQKWyVFgvYQ4I";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);