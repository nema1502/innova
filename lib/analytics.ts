import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns';

export interface MetricData {
  views: number;
  likes: number;
  shares: number;
  date: string;
  platform?: string;
  campaign_id?: string;
  influencer_id?: string;
}

export interface ComparisonResult {
  current: number;
  previous: number;
  change: number;
  percentageChange: number;
  trend: 'up' | 'down' | 'stable';
}

export interface InfluencerComparison {
  influencer_id: string;
  influencer_name: string;
  total_views: number;
  total_likes: number;
  total_shares: number;
  engagement_rate: number;
  rank: number;
}

export interface LowPerformanceAlert {
  type: 'influencer' | 'platform' | 'campaign';
  id: string;
  name: string;
  metric: string;
  value: number;
  average: number;
  deviation: number;
}

export interface Prediction {
  metric: string;
  current: number;
  predicted: number;
  confidence: 'high' | 'medium' | 'low';
  trend: 'increasing' | 'decreasing' | 'stable';
}

export interface Recommendation {
  type: 'platform' | 'timing' | 'influencer' | 'general';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  data?: any;
}

/**
 * Compara métricas del mes actual vs mes anterior
 */
export function compareWithPreviousMonth(
  currentMetrics: MetricData[],
  previousMetrics: MetricData[]
): ComparisonResult {
  const currentTotal = currentMetrics.reduce((sum, m) => sum + m.views, 0);
  const previousTotal = previousMetrics.reduce((sum, m) => sum + m.views, 0);
  
  const change = currentTotal - previousTotal;
  const percentageChange = previousTotal > 0 ? (change / previousTotal) * 100 : 0;
  
  let trend: 'up' | 'down' | 'stable' = 'stable';
  if (percentageChange > 5) trend = 'up';
  else if (percentageChange < -5) trend = 'down';
  
  return {
    current: currentTotal,
    previous: previousTotal,
    change,
    percentageChange,
    trend,
  };
}

/**
 * Compara influencers dentro de una campaña
 */
export function compareInfluencers(
  metrics: (MetricData & { influencers: { name: string } })[]
): InfluencerComparison[] {
  const grouped = metrics.reduce((acc: any, m: any) => {
    const id = m.influencer_id;
    if (!acc[id]) {
      acc[id] = {
        influencer_id: id,
        influencer_name: m.influencers?.name || 'Unknown',
        total_views: 0,
        total_likes: 0,
        total_shares: 0,
      };
    }
    acc[id].total_views += m.views;
    acc[id].total_likes += m.likes;
    acc[id].total_shares += m.shares;
    return acc;
  }, {});

  const influencers = Object.values(grouped).map((inf: any) => ({
    ...inf,
    engagement_rate: inf.total_views > 0 
      ? ((inf.total_likes + inf.total_shares) / inf.total_views) * 100 
      : 0,
    rank: 0,
  }));

  // Ordenar por engagement rate y asignar ranking
  influencers.sort((a: any, b: any) => b.engagement_rate - a.engagement_rate);
  influencers.forEach((inf: any, idx) => {
    inf.rank = idx + 1;
  });

  return influencers as InfluencerComparison[];
}

/**
 * Identifica métricas de bajo desempeño
 */
export function identifyLowPerformance(
  metrics: (MetricData & { campaigns?: { name: string }, influencers?: { name: string } })[]
): LowPerformanceAlert[] {
  const alerts: LowPerformanceAlert[] = [];
  
  // Calcular promedios generales
  const avgViews = metrics.reduce((sum, m) => sum + m.views, 0) / metrics.length;
  const avgEngagement = metrics.reduce((sum, m) => {
    const er = m.views > 0 ? ((m.likes + m.shares) / m.views) * 100 : 0;
    return sum + er;
  }, 0) / metrics.length;

  // Agrupar por influencer
  const byInfluencer = metrics.reduce((acc: any, m: any) => {
    const id = m.influencer_id;
    if (!acc[id]) {
      acc[id] = {
        id,
        name: m.influencers?.name || 'Unknown',
        views: [],
        engagement: [],
      };
    }
    acc[id].views.push(m.views);
    const er = m.views > 0 ? ((m.likes + m.shares) / m.views) * 100 : 0;
    acc[id].engagement.push(er);
    return acc;
  }, {});

  // Detectar influencers con bajo desempeño
  Object.values(byInfluencer).forEach((inf: any) => {
    const infAvgViews = inf.views.reduce((a: number, b: number) => a + b, 0) / inf.views.length;
    const deviation = ((avgViews - infAvgViews) / avgViews) * 100;

    if (deviation > 30) {
      alerts.push({
        type: 'influencer',
        id: inf.id,
        name: inf.name,
        metric: 'views',
        value: infAvgViews,
        average: avgViews,
        deviation,
      });
    }
  });

  // Agrupar por plataforma
  const byPlatform = metrics.reduce((acc: any, m) => {
    const platform = m.platform || 'unknown';
    if (!acc[platform]) {
      acc[platform] = { views: [], engagement: [] };
    }
    acc[platform].views.push(m.views);
    const er = m.views > 0 ? ((m.likes + m.shares) / m.views) * 100 : 0;
    acc[platform].engagement.push(er);
    return acc;
  }, {});

  // Detectar plataformas con bajo engagement
  Object.entries(byPlatform).forEach(([platform, data]: [string, any]) => {
    const platAvgEng = data.engagement.reduce((a: number, b: number) => a + b, 0) / data.engagement.length;
    const deviation = ((avgEngagement - platAvgEng) / avgEngagement) * 100;

    if (deviation > 20) {
      alerts.push({
        type: 'platform',
        id: platform,
        name: platform.charAt(0).toUpperCase() + platform.slice(1),
        metric: 'engagement_rate',
        value: platAvgEng,
        average: avgEngagement,
        deviation,
      });
    }
  });

  return alerts;
}

/**
 * Predicción simple con regresión lineal
 */
export function predictTrends(metrics: MetricData[]): Prediction[] {
  const predictions: Prediction[] = [];
  
  // Ordenar por fecha
  const sorted = [...metrics].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  if (sorted.length < 3) {
    return predictions; // Necesitamos al menos 3 puntos
  }

  // Calcular tendencia de views
  const viewsData = sorted.map((m, i) => ({ x: i, y: m.views }));
  const viewsTrend = linearRegression(viewsData);
  const currentViews = sorted[sorted.length - 1].views;
  const predictedViews = viewsTrend.slope * sorted.length + viewsTrend.intercept;

  predictions.push({
    metric: 'views',
    current: currentViews,
    predicted: Math.round(predictedViews),
    confidence: viewsTrend.r2 > 0.7 ? 'high' : viewsTrend.r2 > 0.4 ? 'medium' : 'low',
    trend: viewsTrend.slope > 0 ? 'increasing' : viewsTrend.slope < 0 ? 'decreasing' : 'stable',
  });

  return predictions;
}

/**
 * Regresión lineal simple
 */
function linearRegression(data: { x: number; y: number }[]): { slope: number; intercept: number; r2: number } {
  const n = data.length;
  const sumX = data.reduce((sum, p) => sum + p.x, 0);
  const sumY = data.reduce((sum, p) => sum + p.y, 0);
  const sumXY = data.reduce((sum, p) => sum + p.x * p.y, 0);
  const sumX2 = data.reduce((sum, p) => sum + p.x * p.x, 0);
  const sumY2 = data.reduce((sum, p) => sum + p.y * p.y, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  // Calcular R²
  const meanY = sumY / n;
  const ssTotal = data.reduce((sum, p) => sum + Math.pow(p.y - meanY, 2), 0);
  const ssResidual = data.reduce((sum, p) => {
    const predicted = slope * p.x + intercept;
    return sum + Math.pow(p.y - predicted, 2);
  }, 0);
  const r2 = 1 - (ssResidual / ssTotal);

  return { slope, intercept, r2 };
}

/**
 * Genera recomendaciones automáticas
 */
export function generateRecommendations(
  metrics: (MetricData & { campaigns?: { name: string }, influencers?: { name: string } })[],
  alerts: LowPerformanceAlert[],
  predictions: Prediction[]
): Recommendation[] {
  const recommendations: Recommendation[] = [];

  // Analizar mejor plataforma
  const byPlatform = metrics.reduce((acc: any, m) => {
    const platform = m.platform || 'unknown';
    if (!acc[platform]) {
      acc[platform] = { views: 0, engagement: 0, count: 0 };
    }
    acc[platform].views += m.views;
    const er = m.views > 0 ? ((m.likes + m.shares) / m.views) * 100 : 0;
    acc[platform].engagement += er;
    acc[platform].count++;
    return acc;
  }, {});

  const platformStats = Object.entries(byPlatform).map(([platform, data]: [string, any]) => ({
    platform,
    avgViews: data.views / data.count,
    avgEngagement: data.engagement / data.count,
  }));

  const bestPlatform = platformStats.sort((a, b) => b.avgEngagement - a.avgEngagement)[0];

  if (bestPlatform) {
    recommendations.push({
      type: 'platform',
      priority: 'high',
      title: `${bestPlatform.platform} es tu mejor plataforma`,
      description: `Con un engagement promedio de ${bestPlatform.avgEngagement.toFixed(2)}%, considera invertir más recursos en ${bestPlatform.platform}.`,
      data: bestPlatform,
    });
  }

  // Recomendaciones basadas en alertas
  if (alerts.length > 0) {
    alerts.slice(0, 2).forEach(alert => {
      recommendations.push({
        type: alert.type === 'influencer' ? 'influencer' : 'platform',
        priority: 'medium',
        title: `Bajo desempeño detectado: ${alert.name}`,
        description: `${alert.name} está ${alert.deviation.toFixed(0)}% por debajo del promedio. Considera revisar la estrategia de contenido.`,
        data: alert,
      });
    });
  }

  // Recomendaciones basadas en predicciones
  predictions.forEach(pred => {
    if (pred.trend === 'decreasing' && pred.confidence !== 'low') {
      recommendations.push({
        type: 'general',
        priority: 'high',
        title: 'Tendencia a la baja detectada',
        description: `Las ${pred.metric} muestran una tendencia descendente. Se predice una disminución del ${((pred.current - pred.predicted) / pred.current * 100).toFixed(1)}%.`,
        data: pred,
      });
    }
  });

  // Análisis de días de la semana (si hay suficientes datos)
  const byDayOfWeek = metrics.reduce((acc: any, m) => {
    const day = new Date(m.date).getDay();
    if (!acc[day]) {
      acc[day] = { views: 0, count: 0 };
    }
    acc[day].views += m.views;
    acc[day].count++;
    return acc;
  }, {});

  const dayStats = Object.entries(byDayOfWeek).map(([day, data]: [string, any]) => ({
    day: parseInt(day),
    avgViews: data.views / data.count,
  }));

  if (dayStats.length >= 3) {
    const bestDay = dayStats.sort((a, b) => b.avgViews - a.avgViews)[0];
    const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

    recommendations.push({
      type: 'timing',
      priority: 'medium',
      title: `Mejor día para publicar: ${dayNames[bestDay.day]}`,
      description: `Los ${dayNames[bestDay.day]}s generan un promedio de ${bestDay.avgViews.toFixed(0)} vistas, considera programar más contenido en este día.`,
      data: bestDay,
    });
  }

  return recommendations.sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
}
