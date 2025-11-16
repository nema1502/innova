export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          role: string;
          created_at: string;
        };
        Insert: {
          id: string;
          email: string;
          role?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: string;
          created_at?: string;
        };
      };
      campaigns: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          start_date: string;
          end_date: string;
          status: 'draft' | 'active' | 'completed' | 'paused';
          created_by: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          start_date: string;
          end_date: string;
          status?: 'draft' | 'active' | 'completed' | 'paused';
          created_by: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          start_date?: string;
          end_date?: string;
          status?: 'draft' | 'active' | 'completed' | 'paused';
          created_by?: string;
          created_at?: string;
        };
      };
      influencers: {
        Row: {
          id: string;
          name: string;
          email: string;
          category: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          category: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          category?: string;
          created_at?: string;
        };
      };
      metrics: {
        Row: {
          id: string;
          campaign_id: string;
          influencer_id: string;
          platform: 'facebook' | 'instagram' | 'tiktok';
          views: number;
          likes: number;
          shares: number;
          date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          campaign_id: string;
          influencer_id: string;
          platform: 'facebook' | 'instagram' | 'tiktok';
          views: number;
          likes: number;
          shares: number;
          date: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          campaign_id?: string;
          influencer_id?: string;
          platform?: 'facebook' | 'instagram' | 'tiktok';
          views?: number;
          likes?: number;
          shares?: number;
          date?: string;
          created_at?: string;
        };
      };
    };
  };
}

export type Campaign = Database['public']['Tables']['campaigns']['Row'];
export type Influencer = Database['public']['Tables']['influencers']['Row'];
export type Metric = Database['public']['Tables']['metrics']['Row'];
export type User = Database['public']['Tables']['users']['Row'];

export interface MetricWithDetails extends Metric {
  campaigns?: Campaign;
  influencers?: Influencer;
}

export interface AnalyticsData {
  totalViews: number;
  totalLikes: number;
  totalShares: number;
  engagementRate: number;
  metrics: MetricWithDetails[];
}
