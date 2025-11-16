'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { createMetric } from '../actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

export default function NewMetricForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [influencers, setInfluencers] = useState<any[]>([]);
  const [selectedCampaign, setSelectedCampaign] = useState('');
  const [selectedInfluencer, setSelectedInfluencer] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const supabase = createClient();

    // Cargar solo campañas activas
    const { data: campaignsData } = await supabase
      .from('campaigns')
      .select('*')
      .eq('status', 'active')
      .order('name');

    // Cargar todos los influencers
    const { data: influencersData } = await supabase
      .from('influencers')
      .select('*')
      .order('name');

    setCampaigns(campaignsData || []);
    setInfluencers(influencersData || []);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await createMetric(formData);

    if (result.error) {
      toast.error(result.error);
      setLoading(false);
      return;
    }

    toast.success('Métrica registrada exitosamente');
    router.push('/dashboard/metrics');
  }

  // Fecha de hoy por defecto
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Cargar Nueva Métrica</h1>
        <p className="text-muted-foreground">
          Ingresa manualmente las métricas de rendimiento de redes sociales
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Formulario de Carga Manual</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Campaña */}
              <div className="space-y-2">
                <Label htmlFor="campaign_id">
                  Campaña Activa <span className="text-red-500">*</span>
                </Label>
                <Select
                  name="campaign_id"
                  value={selectedCampaign}
                  onValueChange={setSelectedCampaign}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una campaña" />
                  </SelectTrigger>
                  <SelectContent>
                    {campaigns.length === 0 ? (
                      <SelectItem value="none" disabled>
                        No hay campañas activas
                      </SelectItem>
                    ) : (
                      campaigns.map((c) => (
                        <SelectItem key={c.id} value={c.id}>
                          {c.name}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
                <input type="hidden" name="campaign_id" value={selectedCampaign} />
              </div>

              {/* Influencer */}
              <div className="space-y-2">
                <Label htmlFor="influencer_id">
                  Influencer <span className="text-red-500">*</span>
                </Label>
                <Select
                  name="influencer_id"
                  value={selectedInfluencer}
                  onValueChange={setSelectedInfluencer}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un influencer" />
                  </SelectTrigger>
                  <SelectContent>
                    {influencers.map((i) => (
                      <SelectItem key={i.id} value={i.id}>
                        {i.name} • {i.category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <input type="hidden" name="influencer_id" value={selectedInfluencer} />
              </div>

              {/* Plataforma */}
              <div className="space-y-2">
                <Label htmlFor="platform">
                  Plataforma <span className="text-red-500">*</span>
                </Label>
                <Select
                  name="platform"
                  value={selectedPlatform}
                  onValueChange={setSelectedPlatform}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona plataforma" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="facebook">Facebook</SelectItem>
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="tiktok">TikTok</SelectItem>
                  </SelectContent>
                </Select>
                <input type="hidden" name="platform" value={selectedPlatform} />
              </div>

              {/* Fecha */}
              <div className="space-y-2">
                <Label htmlFor="date">
                  Fecha <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="date"
                  name="date"
                  defaultValue={today}
                  max={today}
                  required
                />
              </div>

              {/* Views */}
              <div className="space-y-2">
                <Label htmlFor="views">
                  Vistas (Views) <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="number"
                  name="views"
                  placeholder="0"
                  min="0"
                  required
                />
              </div>

              {/* Likes */}
              <div className="space-y-2">
                <Label htmlFor="likes">
                  Me Gusta (Likes) <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="number"
                  name="likes"
                  placeholder="0"
                  min="0"
                  required
                />
              </div>

              {/* Shares */}
              <div className="space-y-2">
                <Label htmlFor="shares">
                  Compartidos (Shares) <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="number"
                  name="shares"
                  placeholder="0"
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="submit" disabled={loading}>
                {loading ? 'Guardando...' : 'Guardar Métrica'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={loading}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>📌 Instrucciones</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>1. <strong>Campaña:</strong> Solo se muestran campañas con estado &quot;Activa&quot;</p>
          <p>2. <strong>Influencer:</strong> Selecciona el creador de contenido</p>
          <p>3. <strong>Plataforma:</strong> Red social donde se publicó el contenido</p>
          <p>4. <strong>Métricas:</strong> Ingresa los números tal como aparecen en la plataforma</p>
          <p>5. El <strong>Engagement Rate</strong> se calculará automáticamente: (likes + shares) / views × 100</p>
        </CardContent>
      </Card>
    </div>
  );
}
