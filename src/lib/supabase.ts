import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos do banco de dados
export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
};

export type Subscription = {
  id: string;
  user_id: string;
  status: 'trial' | 'active' | 'cancelled' | 'expired';
  trial_start_date: string | null;
  trial_end_date: string | null;
  subscription_start_date: string | null;
  subscription_end_date: string | null;
  payment_status: 'pending' | 'approved' | 'failed' | null;
  auto_renew: boolean;
  created_at: string;
  updated_at: string;
};

export type Movie = {
  id: string;
  title: string;
  description: string | null;
  thumbnail_url: string | null;
  video_url: string | null;
  duration: number | null;
  genre: string | null;
  release_year: number | null;
  rating: number | null;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
  added_by: string | null;
};

export type PaymentHistory = {
  id: string;
  subscription_id: string;
  amount: number;
  currency: string;
  payment_date: string;
  payment_method: string | null;
  status: 'pending' | 'approved' | 'failed' | 'refunded';
  transaction_id: string | null;
  created_at: string;
};
