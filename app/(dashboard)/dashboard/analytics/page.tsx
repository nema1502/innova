'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { DatePickerWithRange } from '@/components/ui/date-range-picker';
import { exportToCSV, calculateEngagementRate } from '@/lib/utils';
import {
  compareWithPreviousMonth,
  compareInfluencers,
  identifyLowPerformance,
  predictTrends,
  generateRecommendations,
} from '@/lib/analytics';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, TrendingUp, TrendingDown, AlertTriangle, Lightbulb, Target, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { DateRange } from 'react-day-picker';
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns';

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'];

export default function AnalyticsPage() {
  const [campaignId, setCampaignId] = useState('all');
  const [influencerId, setInfluencerId] = useState('all');
  const [platform, setPlatform] = useState('all');
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [metrics, setMetrics] = useState<any[]>([]);
  const [previousMonthMetrics, setPreviousMonthMetrics] = useState<any[]>([]);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [influencers, setInfluencers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadFilters();
  }, []);

  async function loadFilters() {
    const supabase = createClient();
    const { data: campaignsData } = await supabase.from('campaigns').select('id, name');
    const { data: influencersData } = await supabase.from('influencers').select('id, name');
    setCampaigns(campaignsData || []);
    setInfluencers(influencersData || []);
  }

  async function loadMetrics() {
    setLoading(true);
    const supabase = createClient();

    // Cargar métricas actuales
    let query = supabase.from('metrics').select('*, campaigns(name), influencers(name)');

    if (campaignId && campaignId !== 'all') query = query.eq('campaign_id', campaignId);
    if (influencerId && influencerId !== 'all') query = query.eq('influencer_id', influencerId);
    if (platform && platform !== 'all') query = query.eq('platform', platform);
    
    if (dateRange?.from) {
      query = query.gte('date', format(dateRange.from, 'yyyy-MM-dd'));
    }
    if (dateRange?.to) {
      query = query.lte('date', format(dateRange.to, 'yyyy-MM-dd'));
    }

    const { data } = await query;
    setMetrics(data || []);

    // Cargar métricas del mes anterior para comparación
    const oneMonthAgo = subMonths(new Date(), 1);
    let prevQuery = supabase.from('metrics').select('*, campaigns(name), influencers(name)')
      .gte('date', format(startOfMonth(oneMonthAgo), 'yyyy-MM-dd'))
      .lte('date', format(endOfMonth(oneMonthAgo), 'yyyy-MM-dd'));

    if (campaignId && campaignId !== 'all') prevQuery = prevQuery.eq('campaign_id', campaignId);
    if (influencerId && influencerId !== 'all') prevQuery = prevQuery.eq('influencer_id', influencerId);
    if (platform && platform !== 'all') prevQuery = prevQuery.eq('platform', platform);

    const { data: prevData } = await prevQuery;
    setPreviousMonthMetrics(prevData || []);

    setLoading(false);
  }

  function handleExport() {
    if (metrics.length === 0) {
      toast.error('No hay datos para exportar');
      return;
    }

    const exportData = metrics.map(m => ({
      Campaña: m.campaigns?.name || 'N/A',
      Influencer: m.influencers?.name || 'N/A',
      Plataforma: m.platform,
      Vistas: m.views,
      Likes: m.likes,
      Shares: m.shares,
      'Engagement Rate': calculateEngagementRate(m.likes, m.shares, m.views).toFixed(2) + '%',
      Fecha: m.date,
    }));

    exportToCSV(exportData, `analytics_${new Date().toISOString().split('T')[0]}`);
    toast.success('Datos exportados a CSV');
  }

  // Cálculos básicos
  const totalViews = metrics.reduce((sum, m) => sum + m.views, 0);
  const totalLikes = metrics.reduce((sum, m) => sum + m.likes, 0);
  const totalShares = metrics.reduce((sum, m) => sum + m.shares, 0);
  const engagementRate = calculateEngagementRate(totalLikes, totalShares, totalViews);

  // Comparaciones y análisis avanzado
  const monthComparison = compareWithPreviousMonth(metrics, previousMonthMetrics);
  const influencerComparison = campaignId && campaignId !== 'all' ? compareInfluencers(metrics) : [];
  const lowPerformanceAlerts = identifyLowPerformance(metrics);
  const predictions = predictTrends(metrics);
  const recommendations = generateRecommendations(metrics, lowPerformanceAlerts, predictions);

  // Data para gráficos
  const platformData = Object.entries(
    metrics.reduce((acc: any, m) => {
      acc[m.platform] = (acc[m.platform] || 0) + m.views;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const timelineData = metrics
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(m => ({
      date: m.date,
      views: m.views,
      likes: m.likes,
      shares: m.shares,
    }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics Avanzado</h1>
        <p className="text-muted-foreground">
          Análisis detallado con comparativas, predicciones y recomendaciones
        </p>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros y Rango de Fechas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <Label>Campaña</Label>
              <Select value={campaignId} onValueChange={setCampaignId}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {campaigns.map(c => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Influencer</Label>
              <Select value={influencerId} onValueChange={setInfluencerId}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {influencers.map(i => (
                    <SelectItem key={i.id} value={i.id}>{i.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Plataforma</Label>
              <Select value={platform} onValueChange={setPlatform}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="facebook">Facebook</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="tiktok">TikTok</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Rango de Fechas</Label>
              <DatePickerWithRange date={dateRange} setDate={setDateRange} />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button onClick={loadMetrics} disabled={loading}>
              {loading ? 'Cargando...' : 'Aplicar Filtros'}
            </Button>
            <Button variant="outline" onClick={handleExport} disabled={metrics.length === 0}>
              <Download className="h-4 w-4 mr-2" />
              Exportar CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      {metrics.length > 0 && (
        <>
          {/* KPIs con Comparativas */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Vistas</CardTitle>
                {monthComparison.trend === 'up' ? (
                  <TrendingUp className="h-4 w-4 text-green-600" />
                ) : monthComparison.trend === 'down' ? (
                  <TrendingDown className="h-4 w-4 text-red-600" />
                ) : null}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalViews.toLocaleString()}</div>
                {monthComparison.percentageChange !== 0 && (
                  <p className={`text-xs ${monthComparison.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {monthComparison.percentageChange > 0 ? '+' : ''}
                    {monthComparison.percentageChange.toFixed(1)}% vs mes anterior
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalLikes.toLocaleString()}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Shares</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalShares.toLocaleString()}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{engagementRate.toFixed(2)}%</div>
              </CardContent>
            </Card>
          </div>

          {/* Alertas de Bajo Desempeño */}
          {lowPerformanceAlerts.length > 0 && (
            <Card className="border-yellow-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  Alertas de Bajo Desempeño
                </CardTitle>
                <CardDescription>
                  Elementos que están significativamente por debajo del promedio
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {lowPerformanceAlerts.slice(0, 5).map((alert, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-yellow-50">
                      <div>
                        <p className="font-medium">{alert.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {alert.metric === 'views' ? 'Vistas' : 'Engagement'}: {alert.value.toFixed(0)} 
                          (promedio: {alert.average.toFixed(0)})
                        </p>
                      </div>
                      <Badge variant="destructive">
                        -{alert.deviation.toFixed(0)}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Predicciones */}
          {predictions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-600" />
                  Predicciones y Tendencias
                </CardTitle>
                <CardDescription>
                  Proyecciones basadas en datos históricos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {predictions.map((pred, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium capitalize">{pred.metric}</p>
                        <p className="text-sm text-muted-foreground">
                          Actual: {pred.current.toLocaleString()} → Predicción: {pred.predicted.toLocaleString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge variant={pred.trend === 'increasing' ? 'default' : 'secondary'}>
                          {pred.trend === 'increasing' ? '↑' : pred.trend === 'decreasing' ? '↓' : '→'} {pred.confidence}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recomendaciones Automáticas */}
          {recommendations.length > 0 && (
            <Card className="border-blue-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-blue-600" />
                  Recomendaciones Automáticas
                </CardTitle>
                <CardDescription>
                  Sugerencias basadas en análisis de datos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recommendations.map((rec, idx) => (
                    <div key={idx} className="p-4 border rounded-lg bg-blue-50">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold">{rec.title}</h4>
                        <Badge variant={rec.priority === 'high' ? 'destructive' : rec.priority === 'medium' ? 'default' : 'secondary'}>
                          {rec.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{rec.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Comparación entre Influencers */}
          {influencerComparison.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Ranking de Influencers</CardTitle>
                <CardDescription>
                  Comparativa de rendimiento en la campaña seleccionada
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {influencerComparison.map((inf, idx) => (
                    <div key={inf.influencer_id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge variant={idx === 0 ? 'default' : 'outline'}>
                          #{inf.rank}
                        </Badge>
                        <div>
                          <p className="font-medium">{inf.influencer_name}</p>
                          <p className="text-sm text-muted-foreground">
                            {inf.total_views.toLocaleString()} vistas • {inf.total_likes.toLocaleString()} likes
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{inf.engagement_rate.toFixed(2)}%</p>
                        <p className="text-xs text-muted-foreground">engagement</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Gráficos */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Vistas por Plataforma</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={platformData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribución por Plataforma</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={platformData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {platformData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Evolución Temporal</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={timelineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="views" stroke="#3b82f6" name="Vistas" />
                    <Line type="monotone" dataKey="likes" stroke="#10b981" name="Likes" />
                    <Line type="monotone" dataKey="shares" stroke="#f59e0b" name="Shares" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {metrics.length === 0 && !loading && (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No hay datos para mostrar. Aplica filtros o carga métricas primero.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
