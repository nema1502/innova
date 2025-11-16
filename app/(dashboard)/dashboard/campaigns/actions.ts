'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const campaignSchema = z.object({
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  description: z.string().optional(),
  start_date: z.string(),
  end_date: z.string(),
  status: z.enum(['draft', 'active', 'completed', 'paused']),
});

export async function createCampaign(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'No autenticado' };
  }

  const validation = campaignSchema.safeParse({
    name: formData.get('name'),
    description: formData.get('description'),
    start_date: formData.get('start_date'),
    end_date: formData.get('end_date'),
    status: formData.get('status'),
  });

  if (!validation.success) {
    return { error: validation.error.errors[0].message };
  }

  const { error } = await supabase.from('campaigns').insert({
    ...validation.data,
    created_by: user.id,
  });

  if (error) {
    return { error: 'Error al crear campaña' };
  }

  revalidatePath('/dashboard/campaigns');
  return { success: true };
}

export async function updateCampaign(id: string, formData: FormData) {
  const supabase = await createClient();

  const validation = campaignSchema.safeParse({
    name: formData.get('name'),
    description: formData.get('description'),
    start_date: formData.get('start_date'),
    end_date: formData.get('end_date'),
    status: formData.get('status'),
  });

  if (!validation.success) {
    return { error: validation.error.errors[0].message };
  }

  const { error } = await supabase
    .from('campaigns')
    .update(validation.data)
    .eq('id', id);

  if (error) {
    return { error: 'Error al actualizar campaña' };
  }

  revalidatePath('/dashboard/campaigns');
  return { success: true };
}

export async function deleteCampaign(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from('campaigns').delete().eq('id', id);

  if (error) {
    return { error: 'Error al eliminar campaña' };
  }

  revalidatePath('/dashboard/campaigns');
  return { success: true };
}
