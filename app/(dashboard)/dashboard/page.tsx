import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, Heart, Share2, TrendingUp } from 'lucide-react';
import { calculateEngagementRate } from '@/lib/utils';

export default async function DashboardPage() {
  const supabase = await createClient();

  // Fetch metrics
  const { data: metrics } = await supabase.from('metrics').select('*');

  const totalViews = metrics?.reduce((sum, m) => sum + m.views, 0) || 0;
  const totalLikes = metrics?.reduce((sum, m) => sum + m.likes, 0) || 0;
  const totalShares = metrics?.reduce((sum, m) => sum + m.shares, 0) || 0;
  const engagementRate = calculateEngagementRate(totalLikes, totalShares, totalViews);

  // Fetch counts
  const { count: campaignsCount } = await supabase
    .from('campaigns')
    .select('*', { count: 'exact', head: true });

  const { count: influencersCount } = await supabase
    .from('influencers')
    .select('*', { count: 'exact', head: true });

  const stats = [
    {
      name: 'Total Vistas',
      value: totalViews.toLocaleString(),
      icon: Eye,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      name: 'Total Likes',
      value: totalLikes.toLocaleString(),
      icon: Heart,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      name: 'Total Shares',
      value: totalShares.toLocaleString(),
      icon: Share2,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      name: 'Engagement Rate',
      value: `${engagementRate.toFixed(2)}%`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Vista general de tus campañas de influencers
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.name}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                <div className={`rounded-full p-2 ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Campañas Activas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{campaignsCount || 0}</div>
            <p className="text-sm text-muted-foreground mt-2">
              Total de campañas en el sistema
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Influencers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{influencersCount || 0}</div>
            <p className="text-sm text-muted-foreground mt-2">
              Total de influencers registrados
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
