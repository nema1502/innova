'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const influencerSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  category: z.string().min(2, 'La categoría es requerida'),
});

export async function createInfluencer(formData: FormData) {
  const validation = influencerSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    category: formData.get('category'),
  });

  if (!validation.success) {
    return { error: validation.error.errors[0].message };
  }

  const supabase = await createClient();

  const { error } = await supabase.from('influencers').insert(validation.data);

  if (error) {
    return { error: 'Error al crear influencer' };
  }

  revalidatePath('/dashboard/influencers');
  return { success: true };
}

export async function deleteInfluencer(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from('influencers').delete().eq('id', id);

  if (error) {
    return { error: 'Error al eliminar influencer' };
  }

  revalidatePath('/dashboard/influencers');
  return { success: true };
}
