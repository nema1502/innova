'use client';

import { Campaign } from '@/types/database';
import { formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { deleteCampaign } from './actions';
import { toast } from 'sonner';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const statusColors = {
  draft: 'bg-gray-100 text-gray-800',
  active: 'bg-green-100 text-green-800',
  completed: 'bg-blue-100 text-blue-800',
  paused: 'bg-yellow-100 text-yellow-800',
};

const statusLabels = {
  draft: 'Borrador',
  active: 'Activa',
  completed: 'Completada',
  paused: 'Pausada',
};

export function CampaignsList({ campaigns }: { campaigns: Campaign[] }) {
  async function handleDelete(id: string) {
    if (!confirm('¿Estás seguro de eliminar esta campaña?')) return;

    const result = await deleteCampaign(id);
    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success('Campaña eliminada');
    }
  }

  if (campaigns.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No hay campañas creadas</p>
        <Link href="/dashboard/campaigns/new">
          <Button className="mt-4">Crear Primera Campaña</Button>
        </Link>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nombre</TableHead>
          <TableHead>Descripción</TableHead>
          <TableHead>Fecha Inicio</TableHead>
          <TableHead>Fecha Fin</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {campaigns.map((campaign) => (
          <TableRow key={campaign.id}>
            <TableCell className="font-medium">{campaign.name}</TableCell>
            <TableCell className="max-w-md truncate">
              {campaign.description || '-'}
            </TableCell>
            <TableCell>{formatDate(campaign.start_date)}</TableCell>
            <TableCell>{formatDate(campaign.end_date)}</TableCell>
            <TableCell>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  statusColors[campaign.status]
                }`}
              >
                {statusLabels[campaign.status]}
              </span>
            </TableCell>
            <TableCell className="text-right space-x-2">
              <Link href={`/dashboard/campaigns/${campaign.id}/edit`}>
                <Button variant="outline" size="sm">
                  <Pencil className="h-4 w-4" />
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDelete(campaign.id)}
              >
                <Trash2 className="h-4 w-4 text-red-600" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
