import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default async function MetricsPage() {
  const supabase = await createClient();

  const { data: metrics } = await supabase
    .from('metrics')
    .select('*, campaigns(name), influencers(name)')
    .order('created_at', { ascending: false })
    .limit(50);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Métricas</h1>
          <p className="text-muted-foreground">
            Carga manual y visualización de métricas de rendimiento
          </p>
        </div>
        <Link href="/dashboard/metrics/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Cargar Nueva Métrica
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Últimas Métricas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {metrics?.map((metric: any) => (
              <div key={metric.id} className="border-b pb-4 last:border-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{metric.campaigns?.name || 'N/A'}</h3>
                    <p className="text-sm text-muted-foreground">
                      {metric.influencers?.name || 'N/A'} • {metric.platform}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{metric.date}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-2">
                  <div>
                    <p className="text-sm text-muted-foreground">Vistas</p>
                    <p className="text-lg font-semibold">{metric.views.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Likes</p>
                    <p className="text-lg font-semibold">{metric.likes.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Shares</p>
                    <p className="text-lg font-semibold">{metric.shares.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
