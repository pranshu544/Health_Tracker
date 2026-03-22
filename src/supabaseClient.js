import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ddxjhugltlssygzwqflr.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkeGpodWdsdGxzc3lnendxZmxyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQwMjc4MTYsImV4cCI6MjA4OTYwMzgxNn0.gSYwfZL-ZmM98pMK4QYt_y41d3sZAoXAxflvMevs7TI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
