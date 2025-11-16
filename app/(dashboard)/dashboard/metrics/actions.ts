'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { z } from 'zod';

const MetricSchema = z.object({
  campaign_id: z.string().uuid('Selecciona una campaña válida'),
  influencer_id: z.string().uuid('Selecciona un influencer válido'),
  platform: z.enum(['facebook', 'instagram', 'tiktok'], {
    errorMap: () => ({ message: 'Selecciona una plataforma válida' }),
  }),
  views: z.number().int().min(0, 'Las vistas deben ser un número positivo'),
  likes: z.number().int().min(0, 'Los likes deben ser un número positivo'),
  shares: z.number().int().min(0, 'Los shares deben ser un número positivo'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Fecha inválida'),
});

export async function createMetric(formData: FormData) {
  const supabase = await createClient();

  // Parsear datos
  const rawData = {
    campaign_id: formData.get('campaign_id'),
    influencer_id: formData.get('influencer_id'),
    platform: formData.get('platform'),
    views: parseInt(formData.get('views') as string) || 0,
    likes: parseInt(formData.get('likes') as string) || 0,
    shares: parseInt(formData.get('shares') as string) || 0,
    date: formData.get('date'),
  };

  // Validar con Zod
  const validation = MetricSchema.safeParse(rawData);

  if (!validation.success) {
    return {
      error: validation.error.errors[0].message,
    };
  }

  // Insertar en Supabase
  const { error } = await supabase
    .from('metrics')
    .insert([validation.data]);

  if (error) {
    return {
      error: 'Error al guardar la métrica: ' + error.message,
    };
  }

  revalidatePath('/dashboard/metrics');
  revalidatePath('/dashboard/analytics');
  revalidatePath('/dashboard');

  return { success: true };
}
