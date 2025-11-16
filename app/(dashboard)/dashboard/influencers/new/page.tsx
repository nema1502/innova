'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { createInfluencer } from '../actions';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NewInfluencerPage() {
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    const result = await createInfluencer(formData);
    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success('Influencer creado exitosamente');
      router.push('/dashboard/influencers');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/influencers">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Nuevo Influencer</h1>
          <p className="text-muted-foreground">Registra un nuevo influencer</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Información del Influencer</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre *</Label>
              <Input id="name" name="name" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input id="email" name="email" type="email" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Categoría *</Label>
              <Input id="category" name="category" required placeholder="Ej: Lifestyle, Tech, Fashion" />
            </div>

            <div className="flex gap-4">
              <Button type="submit">Crear Influencer</Button>
              <Link href="/dashboard/influencers">
                <Button type="button" variant="outline">
                  Cancelar
                </Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
